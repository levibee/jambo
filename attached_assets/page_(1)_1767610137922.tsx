"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
  Upload,
  Radio,
  Video,
  MessageSquare,
  PlayCircle,
} from "lucide-react"

export default function DriverDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [whatsappNumber, setWhatsappNumber] = useState("+254712345678")
  const [isEditingWhatsApp, setIsEditingWhatsApp] = useState(false)

  const [experienceFormData, setExperienceFormData] = useState({
    title: "",
    description: "",
    category: "City Tours",
    price: "",
    duration: "",
    type: "video", // video or live
  })

  const [isStreaming, setIsStreaming] = useState(false)
  const [myExperiences, setMyExperiences] = useState([
    {
      id: 1,
      title: "Nairobi City Highlights Tour",
      type: "video",
      views: 234,
      earnings: 4680,
      status: "published",
      thumbnail: "/nairobi-tour.jpg",
    },
    {
      id: 2,
      title: "Karen Blixen Museum Visit",
      type: "video",
      views: 156,
      earnings: 3120,
      status: "published",
      thumbnail: "/karen-museum.jpg",
    },
  ])

  const earningsData = {
    todayEarnings: 5300,
    weekEarnings: 28900,
    monthEarnings: 87500,
    pendingPayout: 24500,
    totalPaidOut: 63000,
    commissionRate: 20,
    tripsToday: 3,
    tripsThisWeek: 15,
    tripsThisMonth: 58,
    averageRating: 4.8,
    experienceEarnings: 12000,
    totalExperiences: 8,
  }

  const recentEarnings = [
    {
      id: "TRF-001",
      date: "Dec 16, 2025",
      time: "2:30 PM",
      route: "JKIA → Westlands",
      fare: 2500,
      commission: 500,
      status: "completed",
    },
    {
      id: "TRF-002",
      date: "Dec 16, 2025",
      time: "11:00 AM",
      route: "Karen → JKIA",
      fare: 3200,
      commission: 640,
      status: "completed",
    },
    {
      id: "TRF-003",
      date: "Dec 16, 2025",
      time: "8:15 AM",
      route: "Westlands → CBD",
      fare: 1600,
      commission: 320,
      status: "completed",
    },
  ]

  const payoutHistory = [
    { date: "Dec 10, 2025", amount: 25000, status: "completed", method: "M-Pesa" },
    { date: "Dec 3, 2025", amount: 22500, status: "completed", method: "Bank Transfer" },
    { date: "Nov 26, 2025", amount: 18000, status: "completed", method: "M-Pesa" },
    { date: "Nov 19, 2025", amount: 15500, status: "completed", method: "M-Pesa" },
  ]

  const handleSaveWhatsApp = () => {
    console.log("[v0] Saving WhatsApp number:", whatsappNumber)
    setIsEditingWhatsApp(false)
  }

  const handleUploadExperience = () => {
    console.log("[v0] Uploading experience:", experienceFormData)
    if (!experienceFormData.title || !experienceFormData.description) {
      alert("Please fill in all required fields")
      return
    }
    alert("Experience uploaded successfully! It will be reviewed and published within 24 hours.")
    setExperienceFormData({
      title: "",
      description: "",
      category: "City Tours",
      price: "",
      duration: "",
      type: "video",
    })
  }

  const handleStartLiveStream = () => {
    console.log("[v0] Starting live stream:", experienceFormData)
    if (!experienceFormData.title || !experienceFormData.description) {
      alert("Please fill in all required fields")
      return
    }
    setIsStreaming(true)
    setTimeout(() => {
      alert("Live stream started! You are now broadcasting to viewers.")
    }, 500)
  }

  const handleStopLiveStream = () => {
    console.log("[v0] Stopping live stream")
    setIsStreaming(false)
    alert("Live stream ended. Your recording will be available for replay.")
  }

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      {/* Top Navigation */}
      <nav className="bg-white shadow-sm border-b sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-2">
              <Car className="w-8 h-8 text-[#ff7e29]" />
              <span className="text-2xl font-bold">JAMBO EXPRESS</span>
              <Badge className="ml-2 bg-[#ff7e29] text-white">Driver</Badge>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="ghost" size="icon">
                <Bell className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon">
                <User className="w-5 h-5" />
              </Button>
            </div>
          </div>
        </div>
      </nav>

      <div className="flex">
        {/* Sidebar */}
        <aside className="w-64 bg-white min-h-screen shadow-sm">
          <div className="p-6 space-y-2">
            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "transfers", label: "My Transfers", icon: Car },
              { id: "experiences", label: "My Experiences", icon: Video },
              { id: "referrals", label: "Referrals", icon: Share2 },
              { id: "earnings", label: "Earnings & Payouts", icon: DollarSign },
              { id: "documents", label: "Documents", icon: FileText },
              { id: "notifications", label: "Notifications", icon: Bell },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  activeTab === tab.id ? "bg-[#ff7e29] text-white" : "text-gray-700 hover:bg-gray-100"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-8">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Driver Dashboard</h1>
                  <Card className="bg-[#ff7e29] text-white">
                    <CardContent className="p-4">
                      <p className="text-sm opacity-90">Your Commission Rate</p>
                      <p className="text-3xl font-bold">{earningsData.commissionRate}%</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-2 border-green-200">
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <MessageSquare className="w-5 h-5 text-green-600" />
                      WhatsApp Notifications
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-gray-600">
                      Receive instant WhatsApp notifications for new transfer requests and bookings
                    </p>
                    <div className="flex items-end gap-4">
                      <div className="flex-1">
                        <Label htmlFor="whatsapp">WhatsApp Number</Label>
                        <Input
                          id="whatsapp"
                          value={whatsappNumber}
                          onChange={(e) => setWhatsappNumber(e.target.value)}
                          disabled={!isEditingWhatsApp}
                          placeholder="+254712345678"
                          className="mt-1"
                        />
                      </div>
                      {isEditingWhatsApp ? (
                        <Button onClick={handleSaveWhatsApp} className="bg-green-600 hover:bg-green-700 text-white">
                          Save Number
                        </Button>
                      ) : (
                        <Button
                          onClick={() => setIsEditingWhatsApp(true)}
                          variant="outline"
                          className="border-green-600 text-green-600"
                        >
                          Update Number
                        </Button>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-sm text-green-600">
                      <CheckCircle className="w-4 h-4" />
                      <span>Notifications enabled</span>
                    </div>
                  </CardContent>
                </Card>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Transfer Earnings</p>
                          <p className="text-2xl font-bold text-[#ff7e29]">
                            KES {earningsData.monthEarnings.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{earningsData.tripsThisMonth} trips</p>
                        </div>
                        <Car className="w-8 h-8 text-[#ff7e29]" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Experience Earnings</p>
                          <p className="text-2xl font-bold text-purple-600">
                            KES {earningsData.experienceEarnings.toLocaleString()}
                          </p>
                          <p className="text-xs text-gray-500 mt-1">{earningsData.totalExperiences} experiences</p>
                        </div>
                        <Video className="w-8 h-8 text-purple-600" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">This Week</p>
                          <p className="text-2xl font-bold text-[#ff7e29]">KES {earningsData.weekEarnings}</p>
                          <p className="text-xs text-gray-500 mt-1">{earningsData.tripsThisWeek} trips</p>
                        </div>
                        <TrendingUp className="w-8 h-8 text-green-500" />
                      </div>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">Average Rating</p>
                          <p className="text-2xl font-bold text-yellow-500">{earningsData.averageRating}</p>
                          <p className="text-xs text-gray-500 mt-1">From {earningsData.tripsThisMonth} reviews</p>
                        </div>
                        <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                      </div>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <Card className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white">
                    <CardContent className="p-6">
                      <h2 className="text-2xl font-bold mb-4">Total Referral Earnings</h2>
                      <p className="text-4xl font-bold">KES 6,000</p>
                      <p className="text-sm opacity-90 mt-2">From 20 successful bookings</p>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardContent className="p-6">
                      <div className="space-y-4">{/* Data for referral links would go here */}</div>
                      <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                        Generate New Referral Link
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Earnings Breakdown</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {recentEarnings.map((earning) => (
                        <div key={earning.id} className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-2">
                                <Badge className="bg-[#ff7e29] text-white">{earning.id}</Badge>
                                <Badge className="bg-green-500 text-white">{earning.status}</Badge>
                              </div>
                              <p className="font-semibold text-gray-800">{earning.route}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {earning.date} at {earning.time}
                                </span>
                              </div>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-600">Trip Fare</p>
                              <p className="text-lg font-semibold text-gray-800">KES {earning.fare}</p>
                              <p className="text-sm text-[#ff7e29] font-bold mt-1">
                                Your Commission: KES {earning.commission}
                              </p>
                              <p className="text-xs text-gray-500">({earningsData.commissionRate}%)</p>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Payout History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      {payoutHistory.map((payout, idx) => (
                        <div key={idx} className="p-4 bg-gray-50 rounded-lg flex items-center justify-between">
                          <div>
                            <p className="font-semibold text-lg">KES {payout.amount}</p>
                            <p className="text-sm text-gray-600">
                              {payout.date} • {payout.method}
                            </p>
                          </div>
                          <Badge className="bg-green-500 text-white">
                            <CheckCircle className="w-4 h-4 mr-1" />
                            {payout.status}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "transfers" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">My Transfers</h1>

                {/* Completed Transfers */}
                <Card>
                  <CardHeader>
                    <CardTitle>Completed Transfers</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">{/* Data for completed transfers would go here */}</div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "referrals" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Referral Dashboard</h1>

                {/* Referral Earnings */}
                <Card className="bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white">
                  <CardContent className="p-6">
                    <h2 className="text-2xl font-bold mb-4">Total Referral Earnings</h2>
                    <p className="text-4xl font-bold">KES 6,000</p>
                    <p className="text-sm opacity-90 mt-2">From 20 successful bookings</p>
                  </CardContent>
                </Card>

                {/* Your Referral Links */}
                <Card>
                  <CardHeader>
                    <CardTitle>Your Referral Links</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">{/* Data for referral links would go here */}</div>
                    <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                      Generate New Referral Link
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "earnings" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Earnings & Payouts</h1>

                {/* Earnings overview */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  {/* Data for earnings overview would go here */}
                </div>

                {/* Payout History */}
                <Card>
                  <CardHeader>
                    <CardTitle>Payout History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">{/* Data for payout history would go here */}</div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "documents" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Driver Verification Documents</h1>

                {/* Document Status */}
                <Card>
                  <CardHeader>
                    <CardTitle>Document Status</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">{/* Data for document status would go here */}</div>
                    <Button className="w-full mt-4 bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                      Upload/Update Documents
                    </Button>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "notifications" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Notifications</h1>

                {/* Notifications */}
                <Card>
                  <CardContent className="p-6">
                    <div className="space-y-4">{/* Data for notifications would go here */}</div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "experiences" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">My Experiences</h1>

                <Tabs defaultValue="overview" className="w-full">
                  <TabsList className="grid w-full grid-cols-4">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="upload">Upload Video</TabsTrigger>
                    <TabsTrigger value="go-live">Go Live</TabsTrigger>
                    <TabsTrigger value="content">My Content</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Total Experiences</p>
                              <p className="text-3xl font-bold text-[#ff7e29]">{myExperiences.length}</p>
                            </div>
                            <Video className="w-8 h-8 text-[#ff7e29]" />
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Total Earnings</p>
                              <p className="text-3xl font-bold text-green-600">
                                KES {myExperiences.reduce((sum, exp) => sum + exp.earnings, 0).toLocaleString()}
                              </p>
                            </div>
                            <DollarSign className="w-8 h-8 text-green-600" />
                          </div>
                        </CardContent>
                      </Card>

                      <Card>
                        <CardContent className="pt-6">
                          <div className="flex items-center justify-between">
                            <div>
                              <p className="text-sm text-gray-600">Total Views</p>
                              <p className="text-3xl font-bold text-blue-600">
                                {myExperiences.reduce((sum, exp) => sum + exp.views, 0)}
                              </p>
                            </div>
                            <Star className="w-8 h-8 text-yellow-500 fill-yellow-500" />
                          </div>
                        </CardContent>
                      </Card>
                    </div>

                    <Card>
                      <CardHeader>
                        <CardTitle>Start Earning with Experiences</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <p className="text-gray-600 mb-4">
                          Share your unique experiences with travelers! Upload videos or go live to showcase amazing
                          locations, tours, and cultural experiences. Earn money for every view and booking.
                        </p>
                        <div className="grid grid-cols-2 gap-4">
                          <Button
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => {
                              const tabs = document.querySelector('[value="upload"]') as HTMLElement
                              tabs?.click()
                            }}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Video
                          </Button>
                          <Button
                            className="bg-red-600 hover:bg-red-700 text-white"
                            onClick={() => {
                              const tabs = document.querySelector('[value="go-live"]') as HTMLElement
                              tabs?.click()
                            }}
                          >
                            <Radio className="w-4 h-4 mr-2" />
                            Go Live Now
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="upload" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Upload className="w-5 h-5 text-[#ff7e29]" />
                          Upload Experience Video
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#ff7e29] transition-colors cursor-pointer bg-gray-50">
                          <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                          <p className="font-semibold mb-1">Click to upload or drag and drop</p>
                          <p className="text-sm text-gray-600">MP4, MOV or AVI (max 2GB)</p>
                          <p className="text-xs text-gray-500 mt-2">Recommended: 1080p, 16:9 aspect ratio</p>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="video-title">Experience Title *</Label>
                            <Input
                              id="video-title"
                              placeholder="e.g., Scenic Drive Through Nairobi"
                              value={experienceFormData.title}
                              onChange={(e) => setExperienceFormData({ ...experienceFormData, title: e.target.value })}
                            />
                          </div>

                          <div>
                            <Label htmlFor="video-description">Description *</Label>
                            <Textarea
                              id="video-description"
                              placeholder="Describe your experience... What will viewers see? What makes it special?"
                              rows={4}
                              value={experienceFormData.description}
                              onChange={(e) =>
                                setExperienceFormData({ ...experienceFormData, description: e.target.value })
                              }
                            />
                          </div>

                          <div className="grid md:grid-cols-3 gap-4">
                            <div>
                              <Label htmlFor="video-category">Category</Label>
                              <select
                                id="video-category"
                                className="w-full border rounded-md p-2 mt-1 bg-white"
                                value={experienceFormData.category}
                                onChange={(e) =>
                                  setExperienceFormData({ ...experienceFormData, category: e.target.value })
                                }
                              >
                                <option>City Tours</option>
                                <option>Nature & Wildlife</option>
                                <option>Culture & Heritage</option>
                                <option>Food Tours</option>
                                <option>Adventure</option>
                                <option>Shopping</option>
                              </select>
                            </div>

                            <div>
                              <Label htmlFor="video-price">Price (KES)</Label>
                              <Input
                                id="video-price"
                                type="number"
                                placeholder="0 for free"
                                value={experienceFormData.price}
                                onChange={(e) =>
                                  setExperienceFormData({ ...experienceFormData, price: e.target.value })
                                }
                              />
                            </div>

                            <div>
                              <Label htmlFor="video-duration">Duration</Label>
                              <Input
                                id="video-duration"
                                placeholder="e.g., 45 min"
                                value={experienceFormData.duration}
                                onChange={(e) =>
                                  setExperienceFormData({ ...experienceFormData, duration: e.target.value })
                                }
                              />
                            </div>
                          </div>

                          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                            <h4 className="font-semibold text-blue-900 mb-2">Tips for Great Experience Videos:</h4>
                            <ul className="text-sm text-blue-800 space-y-1">
                              <li>• Use good lighting and stable camera work</li>
                              <li>• Show unique perspectives and hidden gems</li>
                              <li>• Add commentary or music to engage viewers</li>
                              <li>• Keep videos between 5-15 minutes for best results</li>
                            </ul>
                          </div>

                          <Button
                            className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white"
                            onClick={handleUploadExperience}
                          >
                            <Upload className="w-4 h-4 mr-2" />
                            Upload Experience
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="go-live" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle className="flex items-center gap-2">
                          <Radio className="w-5 h-5 text-[#ff7e29]" />
                          Start a Live Experience
                        </CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-6">
                        {!isStreaming ? (
                          <>
                            <div className="space-y-4">
                              <div>
                                <Label htmlFor="stream-title">Live Stream Title *</Label>
                                <Input
                                  id="stream-title"
                                  placeholder="e.g., Live City Tour of Nairobi"
                                  value={experienceFormData.title}
                                  onChange={(e) =>
                                    setExperienceFormData({ ...experienceFormData, title: e.target.value })
                                  }
                                />
                              </div>

                              <div>
                                <Label htmlFor="stream-description">Description *</Label>
                                <Textarea
                                  id="stream-description"
                                  placeholder="Describe what viewers will experience... Where are you going? What will you show?"
                                  rows={4}
                                  value={experienceFormData.description}
                                  onChange={(e) =>
                                    setExperienceFormData({ ...experienceFormData, description: e.target.value })
                                  }
                                />
                              </div>

                              <div className="grid md:grid-cols-2 gap-4">
                                <div>
                                  <Label htmlFor="stream-category">Category</Label>
                                  <select
                                    id="stream-category"
                                    className="w-full border rounded-md p-2 mt-1 bg-white"
                                    value={experienceFormData.category}
                                    onChange={(e) =>
                                      setExperienceFormData({ ...experienceFormData, category: e.target.value })
                                    }
                                  >
                                    <option>City Tours</option>
                                    <option>Nature & Wildlife</option>
                                    <option>Culture & Heritage</option>
                                    <option>Food Tours</option>
                                    <option>Adventure</option>
                                    <option>Shopping</option>
                                  </select>
                                </div>

                                <div>
                                  <Label htmlFor="stream-price">Price (KES)</Label>
                                  <Input
                                    id="stream-price"
                                    type="number"
                                    placeholder="0 for free"
                                    value={experienceFormData.price}
                                    onChange={(e) =>
                                      setExperienceFormData({ ...experienceFormData, price: e.target.value })
                                    }
                                  />
                                </div>
                              </div>

                              <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                                <h4 className="font-semibold text-yellow-900 mb-2">Before You Go Live:</h4>
                                <ul className="text-sm text-yellow-800 space-y-1">
                                  <li>✓ Check your internet connection (4G or WiFi recommended)</li>
                                  <li>✓ Make sure your phone is fully charged or connected to power</li>
                                  <li>✓ Test your camera and audio</li>
                                  <li>✓ Plan your route and talking points</li>
                                </ul>
                              </div>

                              <Button
                                className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6"
                                onClick={handleStartLiveStream}
                              >
                                <Radio className="w-6 h-6 mr-2" />
                                Start Live Stream
                              </Button>
                            </div>
                          </>
                        ) : (
                          <div className="space-y-6">
                            <div className="bg-red-100 border-2 border-red-500 rounded-lg p-6 text-center">
                              <div className="flex items-center justify-center gap-2 mb-4">
                                <span className="animate-pulse w-4 h-4 bg-red-500 rounded-full"></span>
                                <span className="text-2xl font-bold text-red-600">LIVE</span>
                              </div>
                              <p className="text-lg font-semibold mb-2">{experienceFormData.title}</p>
                              <p className="text-gray-700 mb-4">{experienceFormData.description}</p>

                              <div className="grid grid-cols-3 gap-4 mt-6">
                                <div className="p-3 bg-white rounded-lg">
                                  <p className="text-2xl font-bold text-[#ff7e29]">24</p>
                                  <p className="text-sm text-gray-600">Viewers</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg">
                                  <p className="text-2xl font-bold text-green-600">15:32</p>
                                  <p className="text-sm text-gray-600">Duration</p>
                                </div>
                                <div className="p-3 bg-white rounded-lg">
                                  <p className="text-2xl font-bold text-blue-600">KES 480</p>
                                  <p className="text-sm text-gray-600">Earned</p>
                                </div>
                              </div>
                            </div>

                            <div className="bg-gray-100 rounded-lg p-4">
                              <h4 className="font-semibold mb-2">Live Chat</h4>
                              <div className="bg-white rounded-lg p-3 h-32 overflow-y-auto text-sm">
                                <p className="text-gray-500 italic">Chat messages will appear here...</p>
                              </div>
                            </div>

                            <Button
                              className="w-full bg-red-600 hover:bg-red-700 text-white text-lg py-6"
                              onClick={handleStopLiveStream}
                            >
                              End Live Stream
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>

                  <TabsContent value="content" className="space-y-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Your Content Library</CardTitle>
                      </CardHeader>
                      <CardContent>
                        {myExperiences.length > 0 ? (
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {myExperiences.map((experience) => (
                              <div key={experience.id} className="border rounded-lg overflow-hidden">
                                <img
                                  src={experience.thumbnail || "/placeholder.svg"}
                                  alt={experience.title}
                                  className="w-full h-40 object-cover"
                                />
                                <div className="p-4">
                                  <div className="flex items-center gap-2 mb-2">
                                    <Badge className="bg-purple-500 text-white">{experience.type}</Badge>
                                    <Badge
                                      className={
                                        experience.status === "published"
                                          ? "bg-green-500 text-white"
                                          : "bg-yellow-500 text-white"
                                      }
                                    >
                                      {experience.status}
                                    </Badge>
                                  </div>
                                  <h3 className="font-semibold mb-2">{experience.title}</h3>
                                  <div className="grid grid-cols-2 gap-2 text-sm text-gray-600">
                                    <p>Views: {experience.views}</p>
                                    <p className="text-[#ff7e29] font-semibold">Earned: KES {experience.earnings}</p>
                                  </div>
                                  <div className="flex gap-2 mt-3">
                                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                      <PlayCircle className="w-4 h-4 mr-1" />
                                      View
                                    </Button>
                                    <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                                      Edit
                                    </Button>
                                  </div>
                                </div>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <div className="text-center py-12">
                            <Video className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                            <p className="text-gray-500 mb-4">No content uploaded yet</p>
                            <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                              <Upload className="w-4 h-4 mr-2" />
                              Upload Your First Experience
                            </Button>
                          </div>
                        )}
                      </CardContent>
                    </Card>
                  </TabsContent>
                </Tabs>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
