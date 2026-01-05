"use client"

import { useState } from "react"
import { motion } from "framer-motion"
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
} from "lucide-react"
import Link from "next/link"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [showCreateAccountModal, setShowCreateAccountModal] = useState(false)
  const [newAccountData, setNewAccountData] = useState({
    name: "",
    email: "",
    role: "",
    password: "",
    whatsapp: "",
  })

  const [driverCommissions, setDriverCommissions] = useState([
    { id: 1, name: "David Omondi", commission: 20, status: "active" },
    { id: 2, name: "Grace Achieng", commission: 18, status: "active" },
    { id: 3, name: "John Mwangi", commission: 22, status: "active" },
  ])
  const [globalCommission, setGlobalCommission] = useState(20)

  const [complaints, setComplaints] = useState([
    {
      id: 1,
      user: "Jane Doe",
      bookingId: "#BK12345",
      type: "experience",
      amount: 50,
      reason: "Host cancelled last minute",
      status: "pending",
      date: "Dec 15, 2025",
    },
    {
      id: 2,
      user: "John Smith",
      bookingId: "#BK12346",
      type: "transfer",
      amount: 35,
      reason: "Driver never showed up",
      status: "pending",
      date: "Dec 14, 2025",
    },
  ])

  const [bankDetails, setBankDetails] = useState({
    bankName: "Equity Bank",
    accountName: "Jambo Express Ltd",
    accountNumber: "1234567890",
    swiftCode: "EQBLKENA",
  })

  const liveStreams = [
    {
      id: 1,
      host: "Sarah Johnson",
      title: "Masai Mara Virtual Safari",
      viewers: 124,
      status: "live",
      flagged: false,
    },
    {
      id: 2,
      host: "John Kamau",
      title: "Nairobi City Night Tour",
      viewers: 87,
      status: "live",
      flagged: true,
    },
  ]

  const flaggedContent = [
    {
      id: 1,
      type: "Live Stream",
      title: "Experience XYZ",
      host: "John Kamau",
      reason: "Inappropriate content",
      timestamp: "2 mins ago",
      severity: "high",
    },
    {
      id: 2,
      type: "Uploaded Video",
      title: "City Tour",
      host: "Mary Wanjiku",
      reason: "User reported",
      timestamp: "15 mins ago",
      severity: "medium",
    },
  ]

  const pendingDrivers = [
    {
      id: 1,
      name: "David Omondi",
      vehicle: "Toyota Prado 2021",
      documents: "Complete",
      appliedDate: "Dec 14, 2025",
    },
    {
      id: 2,
      name: "Grace Achieng",
      vehicle: "Honda CRV 2022",
      documents: "Pending Insurance",
      appliedDate: "Dec 15, 2025",
    },
  ]

  const liveFeedback = [
    {
      id: 1,
      experience: "Sunset Yoga Session",
      user: "Client #1234",
      issue: "Stream quality was poor",
      timestamp: "5 mins ago",
      status: "pending",
    },
    {
      id: 2,
      experience: "Virtual Cooking Class",
      user: "Client #5678",
      issue: "Unsafe request from host",
      timestamp: "1 hour ago",
      status: "escalated",
    },
  ]

  const managedAccounts = [
    {
      id: 1,
      name: "John Admin",
      email: "john@jambo.com",
      role: "admin",
      createdBy: "Super Admin",
      createdDate: "Dec 1, 2025",
      status: "active",
    },
    {
      id: 2,
      name: "Sarah Moderator",
      email: "sarah@jambo.com",
      role: "moderator",
      createdBy: "Super Admin",
      createdDate: "Dec 5, 2025",
      status: "active",
    },
    {
      id: 3,
      name: "Mike Support",
      email: "mike@jambo.com",
      role: "support",
      createdBy: "John Admin",
      createdDate: "Dec 10, 2025",
      status: "active",
    },
    {
      id: 4,
      name: "Driver Doe",
      email: "driver@jambo.com",
      role: "driver",
      createdBy: "John Admin",
      createdDate: "Dec 12, 2025",
      status: "active",
    },
  ]

  const [users, setUsers] = useState([
    {
      id: 1,
      name: "Alice Johnson",
      email: "alice@example.com",
      role: "client",
      joined: "Nov 12, 2025",
      bookings: 15,
      spent: 1250,
      status: "active",
    },
    {
      id: 2,
      name: "Bob Smith",
      email: "bob@example.com",
      role: "client",
      joined: "Oct 5, 2025",
      bookings: 8,
      spent: 680,
      status: "active",
    },
    {
      id: 3,
      name: "Carol White",
      email: "carol@example.com",
      role: "client",
      joined: "Dec 1, 2025",
      bookings: 3,
      spent: 215,
      status: "suspended",
    },
  ])

  const [hosts, setHosts] = useState([
    {
      id: 1,
      name: "Sarah Johnson",
      email: "sarah.host@jambo.com",
      experiences: 12,
      rating: 4.9,
      earnings: 5420,
      status: "active",
      verified: true,
    },
    {
      id: 2,
      name: "John Kamau",
      email: "john.host@jambo.com",
      experiences: 8,
      rating: 4.7,
      earnings: 3280,
      status: "active",
      verified: true,
    },
    {
      id: 3,
      name: "Mary Wanjiku",
      email: "mary.host@jambo.com",
      experiences: 5,
      rating: 4.5,
      earnings: 1950,
      status: "pending",
      verified: false,
    },
  ])

  const [transfers, setTransfers] = useState([
    {
      id: "#TRF-1001",
      driver: "David Omondi",
      client: "Alice Johnson",
      route: "JKIA → Westlands",
      date: "Dec 16, 2025",
      time: "2:30 PM",
      fare: 2500,
      status: "completed",
    },
    {
      id: "#TRF-1002",
      driver: "Grace Achieng",
      client: "Bob Smith",
      route: "Karen → JKIA",
      date: "Dec 16, 2025",
      time: "11:00 AM",
      fare: 3200,
      status: "in-progress",
    },
    {
      id: "#TRF-1003",
      driver: "John Mwangi",
      client: "Carol White",
      route: "Westlands → CBD",
      date: "Dec 16, 2025",
      time: "8:15 AM",
      fare: 1600,
      status: "cancelled",
    },
  ])

  const [payments, setPayments] = useState([
    {
      id: "#PAY-5001",
      user: "Alice Johnson",
      bookingId: "#BK12345",
      type: "experience",
      amount: 50,
      method: "M-Pesa",
      date: "Dec 16, 2025",
      status: "completed",
    },
    {
      id: "#PAY-5002",
      user: "Bob Smith",
      bookingId: "#TRF-1001",
      type: "transfer",
      amount: 2500,
      method: "Card",
      date: "Dec 16, 2025",
      status: "completed",
    },
    {
      id: "#PAY-5003",
      user: "Carol White",
      bookingId: "#BK12347",
      type: "experience",
      amount: 75,
      method: "M-Pesa",
      date: "Dec 15, 2025",
      status: "pending",
    },
  ])

  const [driversForVerification, setDriversForVerification] = useState([
    {
      id: 1,
      name: "David Omondi",
      email: "david@jambo.com",
      phone: "+254712345678",
      vehicle: "Toyota Prado 2021",
      plateNumber: "KCA 123X",
      documents: {
        license: "uploaded",
        insurance: "uploaded",
        registration: "uploaded",
        goodConduct: "uploaded",
      },
      appliedDate: "Dec 14, 2025",
      status: "pending",
    },
    {
      id: 2,
      name: "Grace Achieng",
      email: "grace@jambo.com",
      phone: "+254723456789",
      vehicle: "Honda CRV 2022",
      plateNumber: "KCB 456Y",
      documents: {
        license: "uploaded",
        insurance: "pending",
        registration: "uploaded",
        goodConduct: "uploaded",
      },
      appliedDate: "Dec 15, 2025",
      status: "pending",
    },
  ])

  const handleCreateAccount = () => {
    console.log("[v0] Creating new account:", newAccountData)
    setNewAccountData({ name: "", email: "", role: "", password: "", whatsapp: "" })
    setShowCreateAccountModal(false)
  }

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      {/* Top Navigation */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <Shield className="w-8 h-8 text-[#ff7e29]" />
            <h1 className="text-2xl font-bold text-[#ff7e29]">Super Admin Dashboard</h1>
          </div>
          <div className="flex items-center gap-4">
            <Button variant="outline" asChild>
              <Link href="/">View Site</Link>
            </Button>
            <Button variant="ghost" size="icon">
              <Settings className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="w-64 bg-white rounded-lg shadow-sm p-4 h-fit sticky top-24">
          <nav className="space-y-2">
            {[
              { icon: LayoutDashboard, label: "Overview", value: "overview" },
              { icon: Video, label: "Live Stream Monitoring", value: "live-streams" },
              { icon: Users, label: "Users Management", value: "users" },
              { icon: UserCog, label: "Role Management", value: "roles" },
              { icon: UserCheck, label: "Hosts Management", value: "hosts" },
              { icon: Car, label: "Transfers Management", value: "transfers" },
              { icon: Shield, label: "Driver Verification", value: "drivers" },
              { icon: DollarSign, label: "Driver Commissions", value: "driver-commissions" },
              { icon: ImageIcon, label: "Gallery Monitoring", value: "gallery" },
              { icon: DollarSign, label: "Payments", value: "payments" },
              { icon: Flag, label: "Content Moderation", value: "moderation" },
              { icon: AlertTriangle, label: "Live Feedback", value: "feedback" },
              { icon: DollarSign, label: "Cashback & Refunds", value: "cashback" },
              { icon: Settings, label: "Bank Settings", value: "bank-settings" },
              { icon: TrendingUp, label: "Analytics", value: "analytics" },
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
            <button className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-red-600 hover:bg-red-50 transition-colors">
              <LogOut className="w-5 h-5" />
              <span className="text-sm">Logout</span>
            </button>
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {activeTab === "overview" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">System Overview</h1>

                {/* Quick Stats */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Active Live Streams</div>
                      <div className="text-3xl font-bold text-[#ff7e29]">12</div>
                      <div className="text-xs text-gray-500 mt-1">+3 from last hour</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Total Users</div>
                      <div className="text-3xl font-bold">8,542</div>
                      <div className="text-xs text-gray-500 mt-1">+124 this week</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Active Transfers</div>
                      <div className="text-3xl font-bold">23</div>
                      <div className="text-xs text-gray-500 mt-1">Live now</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Revenue (24h)</div>
                      <div className="text-3xl font-bold text-[#ff7e29]">$12,456</div>
                      <div className="text-xs text-gray-500 mt-1">Experiences + Transfers</div>
                    </CardContent>
                  </Card>
                </div>

                {/* Pending Actions */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <AlertTriangle className="w-5 h-5 text-red-500" />
                        Flagged Content ({flaggedContent.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {flaggedContent.map((item) => (
                        <div key={item.id} className="p-3 bg-red-50 border border-red-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <Badge variant={item.severity === "high" ? "destructive" : "secondary"} className="mb-2">
                                {item.severity}
                              </Badge>
                              <h4 className="font-semibold">{item.title}</h4>
                              <p className="text-sm text-gray-600">Host: {item.host}</p>
                              <p className="text-xs text-gray-500 mt-1">{item.reason}</p>
                            </div>
                            <span className="text-xs text-gray-500">{item.timestamp}</span>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              Review
                            </Button>
                            <Button size="sm" variant="destructive">
                              <Ban className="w-4 h-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Shield className="w-5 h-5 text-blue-500" />
                        Pending Driver Verification ({pendingDrivers.length})
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {pendingDrivers.map((driver) => (
                        <div key={driver.id} className="p-3 bg-blue-50 border border-blue-200 rounded-lg">
                          <div className="flex items-start justify-between mb-2">
                            <div>
                              <h4 className="font-semibold">{driver.name}</h4>
                              <p className="text-sm text-gray-600">{driver.vehicle}</p>
                              <p className="text-xs text-gray-500 mt-1">Documents: {driver.documents}</p>
                              <p className="text-xs text-gray-500">Applied: {driver.appliedDate}</p>
                            </div>
                          </div>
                          <div className="flex gap-2 mt-3">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Approve
                            </Button>
                            <Button size="sm" variant="destructive">
                              <XCircle className="w-4 h-4 mr-1" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "live-streams" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Live Stream Monitoring</h1>
                  <Badge className="bg-red-500 text-white">
                    <span className="animate-pulse mr-2">●</span>
                    {liveStreams.length} Live
                  </Badge>
                </div>

                <Tabs defaultValue="grid">
                  <TabsList>
                    <TabsTrigger value="grid">Grid View</TabsTrigger>
                    <TabsTrigger value="list">List View</TabsTrigger>
                  </TabsList>

                  <TabsContent value="grid" className="mt-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {liveStreams.map((stream) => (
                        <Card key={stream.id} className={stream.flagged ? "border-red-500 border-2" : ""}>
                          <CardContent className="pt-6">
                            <div className="aspect-video bg-gray-900 rounded-lg mb-4 relative">
                              <div className="absolute top-2 left-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-semibold flex items-center gap-1">
                                <span className="animate-pulse">●</span>
                                LIVE
                              </div>
                              {stream.flagged && (
                                <div className="absolute top-2 right-2 bg-red-600 text-white px-2 py-1 rounded text-xs font-semibold">
                                  FLAGGED
                                </div>
                              )}
                              <div className="absolute bottom-2 left-2 bg-black/70 text-white px-2 py-1 rounded text-xs">
                                {stream.viewers} viewers
                              </div>
                            </div>
                            <h3 className="font-semibold mb-1">{stream.title}</h3>
                            <p className="text-sm text-gray-600 mb-3">Host: {stream.host}</p>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                <Eye className="w-4 h-4 mr-1" />
                                Monitor
                              </Button>
                              <Button size="sm" variant="destructive">
                                <Ban className="w-4 h-4 mr-1" />
                                Stop
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      ))}
                    </div>
                  </TabsContent>

                  <TabsContent value="list" className="mt-6">
                    <Card>
                      <CardContent className="pt-6">
                        <div className="space-y-3">
                          {liveStreams.map((stream) => (
                            <div
                              key={stream.id}
                              className="flex items-center justify-between p-4 bg-gray-50 rounded-lg"
                            >
                              <div className="flex items-center gap-4">
                                <div className="w-24 h-16 bg-gray-900 rounded relative">
                                  <span className="absolute top-1 left-1 text-[10px] bg-red-500 text-white px-1 rounded">
                                    LIVE
                                  </span>
                                </div>
                                <div>
                                  <h4 className="font-semibold">{stream.title}</h4>
                                  <p className="text-sm text-gray-600">
                                    {stream.host} • {stream.viewers} viewers
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                {stream.flagged && <Badge variant="destructive">Flagged</Badge>}
                                <Button size="sm" variant="outline">
                                  Monitor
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
            )}

            {activeTab === "users" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Users Management</h1>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export
                    </Button>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <CardTitle>All Users</CardTitle>
                      <div className="flex gap-2">
                        <div className="relative">
                          <Search className="w-4 h-4 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                          <Input placeholder="Search users..." className="pl-9 w-64" />
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {users.map((user) => (
                        <div key={user.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{user.name}</h4>
                                <Badge
                                  className={
                                    user.status === "active"
                                      ? "bg-green-500 text-white"
                                      : user.status === "suspended"
                                        ? "bg-red-500 text-white"
                                        : "bg-gray-500 text-white"
                                  }
                                >
                                  {user.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">{user.email}</p>
                              <div className="flex items-center gap-4 text-xs text-gray-500 mt-2">
                                <span>Joined: {user.joined}</span>
                                <span>•</span>
                                <span>{user.bookings} bookings</span>
                                <span>•</span>
                                <span>Total spent: ${user.spent}</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4 mr-1" />
                                View
                              </Button>
                              {user.status === "active" ? (
                                <Button
                                  size="sm"
                                  variant="destructive"
                                  onClick={() => {
                                    const updated = users.map((u) =>
                                      u.id === user.id ? { ...u, status: "suspended" } : u,
                                    )
                                    setUsers(updated)
                                  }}
                                >
                                  <Ban className="w-4 h-4 mr-1" />
                                  Suspend
                                </Button>
                              ) : (
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                  onClick={() => {
                                    const updated = users.map((u) =>
                                      u.id === user.id ? { ...u, status: "active" } : u,
                                    )
                                    setUsers(updated)
                                  }}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Activate
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Users</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">{users.length}</p>
                      <p className="text-xs text-gray-500 mt-1">Active platform users</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Active Users</p>
                      <p className="text-3xl font-bold text-green-600">
                        {users.filter((u) => u.status === "active").length}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Currently active</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Suspended Users</p>
                      <p className="text-3xl font-bold text-red-600">
                        {users.filter((u) => u.status === "suspended").length}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Account suspended</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "hosts" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Hosts Management</h1>
                  <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                    <UserPlus className="w-4 h-4 mr-2" />
                    Add New Host
                  </Button>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>All Hosts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {hosts.map((host) => (
                        <div key={host.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{host.name}</h4>
                                {host.verified && (
                                  <Badge className="bg-blue-500 text-white">
                                    <CheckCircle className="w-3 h-3 mr-1" />
                                    Verified
                                  </Badge>
                                )}
                                <Badge
                                  className={
                                    host.status === "active"
                                      ? "bg-green-500 text-white"
                                      : host.status === "pending"
                                        ? "bg-yellow-500 text-white"
                                        : "bg-gray-500 text-white"
                                  }
                                >
                                  {host.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-2">{host.email}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>{host.experiences} experiences</span>
                                <span>•</span>
                                <span className="flex items-center gap-1">
                                  <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
                                  {host.rating}
                                </span>
                                <span>•</span>
                                <span className="text-[#ff7e29] font-semibold">${host.earnings} earned</span>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4 mr-1" />
                                View Profile
                              </Button>
                              {host.status === "pending" && (
                                <Button
                                  size="sm"
                                  className="bg-green-600 hover:bg-green-700 text-white"
                                  onClick={() => {
                                    const updated = hosts.map((h) =>
                                      h.id === host.id ? { ...h, status: "active", verified: true } : h,
                                    )
                                    setHosts(updated)
                                  }}
                                >
                                  <CheckCircle className="w-4 h-4 mr-1" />
                                  Approve
                                </Button>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Hosts</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">{hosts.length}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Active Hosts</p>
                      <p className="text-3xl font-bold text-green-600">
                        {hosts.filter((h) => h.status === "active").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Pending Approval</p>
                      <p className="text-3xl font-bold text-yellow-600">
                        {hosts.filter((h) => h.status === "pending").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Earnings</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">
                        ${hosts.reduce((sum, h) => sum + h.earnings, 0).toLocaleString()}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "transfers" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Transfers Management</h1>
                  <div className="flex gap-2">
                    <Button variant="outline">
                      <Filter className="w-4 h-4 mr-2" />
                      Filter by Status
                    </Button>
                    <Button variant="outline">
                      <Download className="w-4 h-4 mr-2" />
                      Export Data
                    </Button>
                  </div>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>All Transfers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {transfers.map((transfer) => (
                        <div key={transfer.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-[#ff7e29] text-white">{transfer.id}</Badge>
                                <Badge
                                  className={
                                    transfer.status === "completed"
                                      ? "bg-green-500 text-white"
                                      : transfer.status === "in-progress"
                                        ? "bg-blue-500 text-white"
                                        : "bg-red-500 text-white"
                                  }
                                >
                                  {transfer.status}
                                </Badge>
                              </div>
                              <h4 className="font-semibold text-lg mb-1">{transfer.route}</h4>
                              <div className="grid grid-cols-2 gap-2 text-sm text-gray-600 mt-2">
                                <p>Driver: {transfer.driver}</p>
                                <p>Client: {transfer.client}</p>
                                <p>
                                  {transfer.date} at {transfer.time}
                                </p>
                                <p className="font-semibold text-[#ff7e29]">KES {transfer.fare}</p>
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                <Eye className="w-4 h-4 mr-1" />
                                Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Transfers</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">{transfers.length}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Completed</p>
                      <p className="text-3xl font-bold text-green-600">
                        {transfers.filter((t) => t.status === "completed").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">In Progress</p>
                      <p className="text-3xl font-bold text-blue-600">
                        {transfers.filter((t) => t.status === "in-progress").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">
                        KES {transfers.reduce((sum, t) => sum + t.fare, 0).toLocaleString()}
                      </p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "drivers" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Driver Verification</h1>

                <Card>
                  <CardHeader>
                    <CardTitle>Pending Driver Applications</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {driversForVerification.map((driver) => (
                        <div key={driver.id} className="p-4 bg-blue-50 border-2 border-blue-200 rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold text-lg">{driver.name}</h4>
                                <Badge
                                  className={
                                    driver.status === "pending"
                                      ? "bg-yellow-500 text-white"
                                      : driver.status === "approved"
                                        ? "bg-green-500 text-white"
                                        : "bg-red-500 text-white"
                                  }
                                >
                                  {driver.status}
                                </Badge>
                              </div>
                              <div className="grid grid-cols-2 gap-2 text-sm text-gray-700 mb-3">
                                <p>
                                  <strong>Email:</strong> {driver.email}
                                </p>
                                <p>
                                  <strong>Phone:</strong> {driver.phone}
                                </p>
                                <p>
                                  <strong>Vehicle:</strong> {driver.vehicle}
                                </p>
                                <p>
                                  <strong>Plate:</strong> {driver.plateNumber}
                                </p>
                              </div>
                              <div className="grid grid-cols-4 gap-2 mt-3">
                                <div className="p-2 bg-white rounded border">
                                  <p className="text-xs text-gray-600 mb-1">License</p>
                                  <Badge
                                    className={
                                      driver.documents.license === "uploaded"
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-400 text-white"
                                    }
                                  >
                                    {driver.documents.license}
                                  </Badge>
                                </div>
                                <div className="p-2 bg-white rounded border">
                                  <p className="text-xs text-gray-600 mb-1">Insurance</p>
                                  <Badge
                                    className={
                                      driver.documents.insurance === "uploaded"
                                        ? "bg-green-500 text-white"
                                        : "bg-yellow-500 text-white"
                                    }
                                  >
                                    {driver.documents.insurance}
                                  </Badge>
                                </div>
                                <div className="p-2 bg-white rounded border">
                                  <p className="text-xs text-gray-600 mb-1">Registration</p>
                                  <Badge
                                    className={
                                      driver.documents.registration === "uploaded"
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-400 text-white"
                                    }
                                  >
                                    {driver.documents.registration}
                                  </Badge>
                                </div>
                                <div className="p-2 bg-white rounded border">
                                  <p className="text-xs text-gray-600 mb-1">Good Conduct</p>
                                  <Badge
                                    className={
                                      driver.documents.goodConduct === "uploaded"
                                        ? "bg-green-500 text-white"
                                        : "bg-gray-400 text-white"
                                    }
                                  >
                                    {driver.documents.goodConduct}
                                  </Badge>
                                </div>
                              </div>
                              <p className="text-xs text-gray-600 mt-3">Applied: {driver.appliedDate}</p>
                            </div>
                          </div>

                          {driver.status === "pending" && (
                            <div className="flex gap-2 pt-3 border-t border-blue-300">
                              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                <Eye className="w-4 h-4 mr-1" />
                                View Documents
                              </Button>
                              <Button
                                size="sm"
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => {
                                  const updated = driversForVerification.map((d) =>
                                    d.id === driver.id ? { ...d, status: "approved" } : d,
                                  )
                                  setDriversForVerification(updated)
                                  console.log("[v0] Approved driver:", driver.name)
                                }}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Approve Driver
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="flex-1"
                                onClick={() => {
                                  const updated = driversForVerification.map((d) =>
                                    d.id === driver.id ? { ...d, status: "rejected" } : d,
                                  )
                                  setDriversForVerification(updated)
                                  console.log("[v0] Rejected driver:", driver.name)
                                }}
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "payments" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Payments Management</h1>
                  <Button variant="outline">
                    <Download className="w-4 h-4 mr-2" />
                    Export Report
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Payments</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">{payments.length}</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Completed</p>
                      <p className="text-3xl font-bold text-green-600">
                        {payments.filter((p) => p.status === "completed").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Pending</p>
                      <p className="text-3xl font-bold text-yellow-600">
                        {payments.filter((p) => p.status === "pending").length}
                      </p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Revenue</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">
                        ${payments.reduce((sum, p) => sum + p.amount, 0).toLocaleString()}
                      </p>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Payments</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {payments.map((payment) => (
                        <div key={payment.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-[#ff7e29] text-white">{payment.id}</Badge>
                                <Badge className="bg-purple-500 text-white">{payment.type}</Badge>
                                <Badge
                                  className={
                                    payment.status === "completed"
                                      ? "bg-green-500 text-white"
                                      : "bg-yellow-500 text-white"
                                  }
                                >
                                  {payment.status}
                                </Badge>
                              </div>
                              <p className="font-semibold mb-1">{payment.user}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600">
                                <span>Booking: {payment.bookingId}</span>
                                <span>•</span>
                                <span>Method: {payment.method}</span>
                                <span>•</span>
                                <span>{payment.date}</span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-2xl font-bold text-[#ff7e29]">${payment.amount}</p>
                              <Button size="sm" variant="outline" className="mt-2 bg-transparent">
                                <Eye className="w-4 h-4 mr-1" />
                                Details
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "moderation" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Content Moderation</h1>

                <Card className="bg-red-50 border-red-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-8 h-8 text-red-600" />
                      <div>
                        <p className="font-semibold text-red-900 text-lg">Content Flagged for Review</p>
                        <p className="text-sm text-red-700">
                          {flaggedContent.length} items require immediate attention
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Flagged Content Queue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {flaggedContent.map((item) => (
                        <div key={item.id} className="p-4 bg-red-50 border-2 border-red-200 rounded-lg">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge
                                  variant={item.severity === "high" ? "destructive" : "secondary"}
                                  className="text-sm"
                                >
                                  {item.severity.toUpperCase()}
                                </Badge>
                                <Badge className="bg-purple-500 text-white">{item.type}</Badge>
                              </div>
                              <h4 className="font-semibold text-lg mb-1">{item.title}</h4>
                              <p className="text-sm text-gray-700 mb-1">Host: {item.host}</p>
                              <p className="text-sm text-red-600 font-medium mb-2">Reason: {item.reason}</p>
                              <p className="text-xs text-gray-500">{item.timestamp}</p>
                            </div>
                          </div>

                          <div className="flex gap-2 pt-3 border-t border-red-300">
                            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                              <Eye className="w-4 h-4 mr-1" />
                              Review Content
                            </Button>
                            <Button
                              size="sm"
                              className="flex-1 bg-yellow-600 hover:bg-yellow-700 text-white"
                              onClick={() => {
                                console.log("[v0] Warning sent to:", item.host)
                                alert(`Warning sent to ${item.host}`)
                              }}
                            >
                              Send Warning
                            </Button>
                            <Button
                              size="sm"
                              variant="destructive"
                              className="flex-1"
                              onClick={() => {
                                console.log("[v0] Content removed:", item.title)
                                alert(`Content "${item.title}" has been removed`)
                              }}
                            >
                              <Ban className="w-4 h-4 mr-1" />
                              Remove Content
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Flagged</p>
                      <p className="text-3xl font-bold text-red-600">{flaggedContent.length}</p>
                      <p className="text-xs text-gray-500 mt-1">Pending review</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">High Priority</p>
                      <p className="text-3xl font-bold text-red-600">
                        {flaggedContent.filter((f) => f.severity === "high").length}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Urgent action needed</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Content Removed (30d)</p>
                      <p className="text-3xl font-bold text-[#ff7e29]">47</p>
                      <p className="text-xs text-gray-500 mt-1">Last month</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {activeTab === "driver-commissions" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Driver Commission Management</h1>

                <Card className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90 mb-1">Global Commission Rate</p>
                        <p className="text-4xl font-bold">{globalCommission}%</p>
                        <p className="text-sm opacity-90 mt-2">Applied to all new drivers by default</p>
                      </div>
                      <div className="flex gap-2">
                        <Input
                          type="number"
                          value={globalCommission}
                          onChange={(e) => setGlobalCommission(Number(e.target.value))}
                          className="w-20 text-gray-900"
                        />
                        <Button variant="secondary" onClick={() => console.log("[v0] Updated global commission")}>
                          Update
                        </Button>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Individual Driver Commissions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {driverCommissions.map((driver) => (
                        <div key={driver.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="font-semibold">{driver.name}</p>
                              <p className="text-sm text-gray-600">Driver ID: #DRV-{driver.id}</p>
                            </div>
                            <div className="flex items-center gap-4">
                              <div className="text-right">
                                <p className="text-sm text-gray-600">Commission Rate</p>
                                <p className="text-2xl font-bold text-[#ff7e29]">{driver.commission}%</p>
                              </div>
                              <div className="flex gap-2">
                                <Input
                                  type="number"
                                  defaultValue={driver.commission}
                                  className="w-20"
                                  onChange={(e) => {
                                    const updated = [...driverCommissions]
                                    updated[driver.id - 1].commission = Number(e.target.value)
                                    setDriverCommissions(updated)
                                  }}
                                />
                                <Button size="sm" className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                                  Update
                                </Button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "feedback" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Live Feedback & Reports</h1>
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Client Reports</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {liveFeedback.map((feedback) => (
                      <div key={feedback.id} className="p-4 bg-gray-50 rounded-lg">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <h4 className="font-semibold">{feedback.experience}</h4>
                            <p className="text-sm text-gray-600">User: {feedback.user}</p>
                            <p className="text-sm text-red-600 mt-2">{feedback.issue}</p>
                          </div>
                          <div className="text-right">
                            <Badge
                              variant={feedback.status === "escalated" ? "destructive" : "secondary"}
                              className="mb-2"
                            >
                              {feedback.status}
                            </Badge>
                            <p className="text-xs text-gray-500">{feedback.timestamp}</p>
                          </div>
                        </div>
                        <div className="flex gap-2 mt-3">
                          <Button size="sm" variant="outline">
                            Review Details
                          </Button>
                          <Button size="sm" className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                            Mark Resolved
                          </Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "gallery" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Gallery Monitoring</h1>
                <Card>
                  <CardHeader>
                    <CardTitle>Recent Host Uploads - Pending Review</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-3 gap-4">
                      {[1, 2, 3].map((i) => (
                        <div key={i} className="border rounded-lg overflow-hidden">
                          <img
                            src={`/art-gallery.png?key=v4jk7&height=200&width=300&query=gallery${i}`}
                            alt={`Gallery ${i}`}
                            className="w-full h-48 object-cover"
                          />
                          <div className="p-3">
                            <p className="text-sm font-semibold mb-1">Safari Experience Photo</p>
                            <p className="text-xs text-gray-600 mb-3">By: Host Name</p>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                Approve
                              </Button>
                              <Button size="sm" variant="destructive" className="flex-1">
                                Remove
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "analytics" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Reports & Analytics</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Revenue Breakdown</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">Experiences Revenue</span>
                          <span className="font-bold text-[#ff7e29]">$8,230</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                          <span className="text-sm">Transfers Revenue</span>
                          <span className="font-bold text-[#ff7e29]">$4,226</span>
                        </div>
                        <div className="flex items-center justify-between p-3 bg-[#ff7e29] text-white rounded-lg">
                          <span className="text-sm font-semibold">Total Revenue (24h)</span>
                          <span className="font-bold">$12,456</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Top Performing Hosts</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {["Sarah Johnson", "John Kamau", "Mary Wanjiku"].map((host, i) => (
                          <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center gap-3">
                              <div className="w-8 h-8 bg-[#ff7e29] rounded-full flex items-center justify-center text-white font-bold">
                                {i + 1}
                              </div>
                              <span className="text-sm">{host}</span>
                            </div>
                            <span className="text-sm font-semibold">${(850 - i * 100).toFixed(0)}</span>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}

            {/* Cashback & Refunds tab */}
            {activeTab === "cashback" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Cashback & Refunds Management</h1>

                <Card className="bg-yellow-50 border-yellow-200">
                  <CardContent className="p-6">
                    <div className="flex items-center gap-3">
                      <AlertTriangle className="w-6 h-6 text-yellow-600" />
                      <div>
                        <p className="font-semibold text-yellow-900">Pending Refund Requests</p>
                        <p className="text-sm text-yellow-700">
                          {complaints.filter((c) => c.status === "pending").length} complaints awaiting review
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Refund Complaints Queue</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {complaints.map((complaint) => (
                        <div key={complaint.id} className="p-4 bg-gray-50 rounded-lg border border-gray-200">
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <h4 className="font-semibold">{complaint.user}</h4>
                                <Badge className="bg-[#ff7e29] text-white">{complaint.type}</Badge>
                                <Badge
                                  variant={complaint.status === "pending" ? "secondary" : "default"}
                                  className={
                                    complaint.status === "approved"
                                      ? "bg-green-500 text-white"
                                      : complaint.status === "rejected"
                                        ? "bg-red-500 text-white"
                                        : ""
                                  }
                                >
                                  {complaint.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600 mb-1">Booking ID: {complaint.bookingId}</p>
                              <p className="text-sm text-red-600 mb-1">Reason: {complaint.reason}</p>
                              <p className="text-xs text-gray-500">Submitted: {complaint.date}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600 mb-1">Refund Amount</p>
                              <p className="text-2xl font-bold text-[#ff7e29]">${complaint.amount}</p>
                            </div>
                          </div>

                          {complaint.status === "pending" && (
                            <div className="flex gap-2 pt-3 border-t">
                              <Button
                                size="sm"
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white"
                                onClick={() => {
                                  const updated = complaints.map((c) =>
                                    c.id === complaint.id ? { ...c, status: "approved" } : c,
                                  )
                                  setComplaints(updated)
                                  console.log("[v0] Approved refund for", complaint.user)
                                }}
                              >
                                <CheckCircle className="w-4 h-4 mr-1" />
                                Approve Refund
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 bg-transparent"
                                onClick={() => {
                                  const partialAmount = prompt(
                                    `Enter partial refund amount (max $${complaint.amount}):`,
                                  )
                                  if (partialAmount) {
                                    console.log("[v0] Partial refund approved:", partialAmount)
                                  }
                                }}
                              >
                                Partial Refund
                              </Button>
                              <Button
                                size="sm"
                                variant="destructive"
                                className="flex-1"
                                onClick={() => {
                                  const updated = complaints.map((c) =>
                                    c.id === complaint.id ? { ...c, status: "rejected" } : c,
                                  )
                                  setComplaints(updated)
                                  console.log("[v0] Rejected refund for", complaint.user)
                                }}
                              >
                                <XCircle className="w-4 h-4 mr-1" />
                                Reject
                              </Button>
                            </div>
                          )}

                          {complaint.status === "approved" && (
                            <div className="pt-3 border-t">
                              <div className="flex items-center gap-2 text-green-600">
                                <CheckCircle className="w-4 h-4" />
                                <span className="text-sm font-semibold">Refund Approved - Processing payment</span>
                              </div>
                            </div>
                          )}

                          {complaint.status === "rejected" && (
                            <div className="pt-3 border-t">
                              <div className="flex items-center gap-2 text-red-600">
                                <XCircle className="w-4 h-4" />
                                <span className="text-sm font-semibold">Refund Request Rejected</span>
                              </div>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Total Refunds (This Month)</p>
                      <p className="text-3xl font-bold text-red-600">$1,245</p>
                      <p className="text-xs text-gray-500 mt-1">32 transactions</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Pending Requests</p>
                      <p className="text-3xl font-bold text-yellow-600">
                        {complaints.filter((c) => c.status === "pending").length}
                      </p>
                      <p className="text-xs text-gray-500 mt-1">Awaiting review</p>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <p className="text-sm text-gray-600 mb-1">Approval Rate</p>
                      <p className="text-3xl font-bold text-green-600">78%</p>
                      <p className="text-xs text-gray-500 mt-1">Last 30 days</p>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
            {/* End Cashback & Refunds tab */}

            {/* Bank Settings tab */}
            {activeTab === "bank-settings" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Bank Account Settings</h1>

                <Card className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm opacity-90 mb-1">Connected Bank Account</p>
                        <p className="text-2xl font-bold">{bankDetails.bankName}</p>
                        <p className="text-sm opacity-90 mt-2">{bankDetails.accountName}</p>
                      </div>
                      <CheckCircle className="w-12 h-12 opacity-90" />
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Bank Account Details</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="bankName">Bank Name</Label>
                          <Input
                            id="bankName"
                            value={bankDetails.bankName}
                            onChange={(e) => setBankDetails({ ...bankDetails, bankName: e.target.value })}
                            placeholder="Enter bank name"
                          />
                        </div>
                        <div>
                          <Label htmlFor="accountName">Account Name</Label>
                          <Input
                            id="accountName"
                            value={bankDetails.accountName}
                            onChange={(e) => setBankDetails({ ...bankDetails, accountName: e.target.value })}
                            placeholder="Enter account name"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="accountNumber">Account Number</Label>
                          <Input
                            id="accountNumber"
                            value={bankDetails.accountNumber}
                            onChange={(e) => setBankDetails({ ...bankDetails, accountNumber: e.target.value })}
                            placeholder="Enter account number"
                          />
                        </div>
                        <div>
                          <Label htmlFor="swiftCode">SWIFT/BIC Code</Label>
                          <Input
                            id="swiftCode"
                            value={bankDetails.swiftCode}
                            onChange={(e) => setBankDetails({ ...bankDetails, swiftCode: e.target.value })}
                            placeholder="Enter SWIFT code"
                          />
                        </div>
                      </div>

                      <div className="pt-4">
                        <Button
                          type="button"
                          className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                          onClick={() => {
                            console.log("[v0] Updated bank details:", bankDetails)
                            alert("Bank details updated successfully!")
                          }}
                        >
                          Save Bank Details
                        </Button>
                      </div>
                    </form>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Withdrawal History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {[
                        { date: "Dec 15, 2025", amount: 15420, status: "completed" },
                        { date: "Dec 8, 2025", amount: 12350, status: "completed" },
                        { date: "Dec 1, 2025", amount: 18900, status: "completed" },
                        { date: "Nov 24, 2025", amount: 14200, status: "completed" },
                      ].map((withdrawal, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <p className="font-semibold">{withdrawal.date}</p>
                            <p className="text-sm text-gray-600">
                              To: {bankDetails.accountName} ({bankDetails.accountNumber})
                            </p>
                          </div>
                          <div className="text-right">
                            <p className="text-lg font-bold text-[#ff7e29]">${withdrawal.amount.toLocaleString()}</p>
                            <Badge className="bg-green-500 text-white">{withdrawal.status}</Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Request Withdrawal</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Available Balance</p>
                        <p className="text-3xl font-bold text-[#ff7e29]">$23,456</p>
                      </div>

                      <div>
                        <Label htmlFor="withdrawAmount">Withdrawal Amount ($)</Label>
                        <Input id="withdrawAmount" type="number" placeholder="Enter amount" />
                      </div>

                      <Button
                        className="w-full bg-green-600 hover:bg-green-700 text-white"
                        onClick={() => {
                          console.log("[v0] Withdrawal requested")
                          alert("Withdrawal request submitted! Processing time: 2-3 business days")
                        }}
                      >
                        <DollarSign className="w-4 h-4 mr-2" />
                        Request Withdrawal
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
            {/* End Bank Settings tab */}

            {activeTab === "roles" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Role Management</h1>
                  <Button
                    onClick={() => setShowCreateAccountModal(true)}
                    className="bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                  >
                    <UserPlus className="w-4 h-4 mr-2" />
                    Create New Account
                  </Button>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Managed Accounts</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {managedAccounts.map((account) => (
                        <div key={account.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <p className="font-semibold">{account.name}</p>
                                <Badge
                                  className={
                                    account.role === "admin"
                                      ? "bg-red-500 text-white"
                                      : account.role === "moderator"
                                        ? "bg-blue-500 text-white"
                                        : account.role === "driver"
                                          ? "bg-[#ff7e29] text-white"
                                          : "bg-gray-500 text-white"
                                  }
                                >
                                  {account.role}
                                </Badge>
                                <Badge className="bg-green-500 text-white">{account.status}</Badge>
                              </div>
                              <p className="text-sm text-gray-600">{account.email}</p>
                              <p className="text-xs text-gray-500 mt-1">
                                Created by {account.createdBy} on {account.createdDate}
                              </p>
                            </div>
                            <div className="flex gap-2">
                              <Button size="sm" variant="outline">
                                Edit
                              </Button>
                              <Button size="sm" variant="destructive">
                                Suspend
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                {/* Role Permissions */}
                <Card>
                  <CardHeader>
                    <CardTitle>Role Permissions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                      <div className="p-4 border-2 border-purple-200 rounded-lg">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                          <Shield className="w-5 h-5 text-purple-600" />
                          Admin
                        </h3>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>• Full system access</li>
                          <li>• User management</li>
                          <li>• Content moderation</li>
                          <li>• Financial reports</li>
                          <li>• System settings</li>
                        </ul>
                      </div>
                      <div className="p-4 border-2 border-blue-200 rounded-lg">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                          <Eye className="w-5 h-5 text-blue-600" />
                          Moderator
                        </h3>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>• Content moderation</li>
                          <li>• Stream monitoring</li>
                          <li>• User reports</li>
                          <li>• Ban/suspend users</li>
                        </ul>
                      </div>
                      <div className="p-4 border-2 border-orange-200 rounded-lg">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                          <Car className="w-5 h-5 text-orange-600" />
                          Driver
                        </h3>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>• Manage transfers</li>
                          <li>• View bookings</li>
                          <li>• Track earnings</li>
                          <li>• Referral system</li>
                        </ul>
                      </div>
                      <div className="p-4 border-2 border-green-200 rounded-lg">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                          <UserCheck className="w-5 h-5 text-green-600" />
                          Support
                        </h3>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>• Customer support</li>
                          <li>• View user data</li>
                          <li>• Ticket management</li>
                          <li>• Basic reports</li>
                        </ul>
                      </div>
                      <div className="p-4 border-2 border-yellow-200 rounded-lg">
                        <h3 className="font-bold text-lg mb-2 flex items-center gap-2">
                          <UserCog className="w-5 h-5 text-yellow-600" />
                          Host
                        </h3>
                        <ul className="text-sm space-y-1 text-gray-600">
                          <li>• Experience management</li>
                          <li>• Gallery uploads</li>
                        </ul>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Create New Account</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="name">Full Name</Label>
                          <Input id="name" placeholder="Enter full name" />
                        </div>
                        <div>
                          <Label htmlFor="email">Email Address</Label>
                          <Input id="email" type="email" placeholder="user@example.com" />
                        </div>
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="phone">Phone Number</Label>
                          <Input id="phone" placeholder="+254..." />
                        </div>
                        <div>
                          <Label htmlFor="password">Password</Label>
                          <Input id="password" type="password" placeholder="••••••••" />
                        </div>
                      </div>
                      <div>
                        <Label htmlFor="role">Select Role</Label>
                        <select
                          id="role"
                          className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-[#ff7e29]"
                          defaultValue=""
                        >
                          <option value="" disabled>
                            Choose a role...
                          </option>
                          <option value="admin">Admin - Full system access</option>
                          <option value="moderator">Moderator - Content & user moderation</option>
                          <option value="support">Support - Customer service only</option>
                          <option value="driver">Driver - Transfer earnings tracking</option>
                          <option value="host">Host - Experience management</option>
                        </select>
                      </div>
                      <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                        <UserPlus className="w-4 h-4 mr-2" />
                        Create Account
                      </Button>
                    </form>
                  </CardContent>
                </Card>

                {/* Driver Commission Management */}
                <Card>
                  <CardHeader>
                    <CardTitle>Driver Commission Management</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="p-4 bg-blue-50 border border-blue-200 rounded-lg">
                        <h3 className="font-semibold mb-3">Global Commission Rate</h3>
                        <div className="flex items-center gap-4">
                          <div className="flex-1">
                            <Label htmlFor="globalRate">Default Rate for All Drivers (%)</Label>
                            <Input id="globalRate" type="number" defaultValue="20" min="0" max="100" />
                          </div>
                          <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white mt-6">
                            Update Global Rate
                          </Button>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <h3 className="font-semibold">Individual Driver Rates</h3>
                        {[
                          { id: 1, name: "John Kamau", currentRate: 20, trips: 156, earnings: 312000 },
                          { id: 2, name: "Mary Wanjiku", currentRate: 22, trips: 203, earnings: 447600 },
                          { id: 3, name: "Peter Ochieng", currentRate: 18, trips: 98, earnings: 176400 },
                          { id: 4, name: "Susan Akinyi", currentRate: 20, trips: 145, earnings: 290000 },
                        ].map((driver) => (
                          <div key={driver.id} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div className="flex-1">
                                <h4 className="font-semibold">{driver.name}</h4>
                                <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                  <span>{driver.trips} trips completed</span>
                                  <span>Total earnings: KES {driver.earnings.toLocaleString()}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <div className="text-right">
                                  <p className="text-sm text-gray-600">Current Rate</p>
                                  <p className="text-2xl font-bold text-[#ff7e29]">{driver.currentRate}%</p>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Input
                                    type="number"
                                    defaultValue={driver.currentRate}
                                    min="0"
                                    max="100"
                                    className="w-20"
                                  />
                                  <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                                    Update
                                  </Button>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}
          </motion.div>
        </main>
      </div>

      {/* Create Account Modal */}
      {showCreateAccountModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white rounded-lg p-6 max-w-md w-full"
          >
            <h2 className="text-2xl font-bold mb-4">Create New Account</h2>
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">Full Name</Label>
                <Input
                  id="name"
                  value={newAccountData.name}
                  onChange={(e) => setNewAccountData({ ...newAccountData, name: e.target.value })}
                  placeholder="Enter full name"
                />
              </div>
              <div>
                <Label htmlFor="email">Email Address</Label>
                <Input
                  id="email"
                  type="email"
                  value={newAccountData.email}
                  onChange={(e) => setNewAccountData({ ...newAccountData, email: e.target.value })}
                  placeholder="email@example.com"
                />
              </div>
              <div>
                <Label htmlFor="create-whatsapp">WhatsApp Number</Label>
                <Input
                  id="create-whatsapp"
                  value={newAccountData.whatsapp}
                  onChange={(e) => setNewAccountData({ ...newAccountData, whatsapp: e.target.value })}
                  placeholder="+254712345678"
                />
                <p className="text-xs text-gray-500 mt-1">For receiving notifications and alerts</p>
              </div>
              <div>
                <Label htmlFor="role">Select Role</Label>
                <select
                  id="role"
                  value={newAccountData.role}
                  onChange={(e) => setNewAccountData({ ...newAccountData, role: e.target.value })}
                  className="w-full p-2 border rounded-md bg-white"
                >
                  <option value="">-- Select a Role --</option>
                  <option value="admin">Admin - Full system access</option>
                  <option value="moderator">Moderator - Content moderation</option>
                  <option value="driver">Driver - Transfer management</option>
                  <option value="support">Support - Customer service</option>
                </select>
              </div>
              <div>
                <Label htmlFor="password">Temporary Password</Label>
                <Input
                  id="password"
                  type="password"
                  value={newAccountData.password}
                  onChange={(e) => setNewAccountData({ ...newAccountData, password: e.target.value })}
                  placeholder="Enter temporary password"
                />
              </div>
            </div>
            <div className="flex gap-3 mt-6">
              <Button
                onClick={handleCreateAccount}
                className="flex-1 bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                disabled={
                  !newAccountData.role || !newAccountData.name || !newAccountData.email || !newAccountData.password
                }
              >
                Create Account
              </Button>
              <Button onClick={() => setShowCreateAccountModal(false)} variant="outline" className="flex-1">
                Cancel
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  )
}
