"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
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
              <TabsTrigger
                value="referrals"
                className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
              >
                Referrals
              </TabsTrigger>
              <TabsTrigger
                value="analytics"
                className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
              >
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

            <TabsContent value="schedule" className="space-y-6">
              <div className="grid lg:grid-cols-2 gap-6">
                {/* Schedule New Stream Card */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Calendar className="w-5 h-5 text-[#ff7e29]" />
                      Schedule a Stream
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <div>
                      <Label htmlFor="schedule-title">Stream Title</Label>
                      <Input id="schedule-title" placeholder="e.g., Sunset Safari in Maasai Mara" />
                    </div>

                    <div>
                      <Label htmlFor="schedule-description">Description</Label>
                      <Textarea id="schedule-description" placeholder="What will viewers experience..." rows={3} />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="schedule-date">Date</Label>
                        <Input id="schedule-date" type="date" />
                      </div>
                      <div>
                        <Label htmlFor="schedule-time">Time (EAT)</Label>
                        <Input id="schedule-time" type="time" />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="schedule-duration">Duration</Label>
                        <select id="schedule-duration" className="w-full border rounded-md p-2 mt-1">
                          <option>30 minutes</option>
                          <option>1 hour</option>
                          <option>1.5 hours</option>
                          <option>2 hours</option>
                          <option>3 hours</option>
                        </select>
                      </div>
                      <div>
                        <Label htmlFor="schedule-category">Category</Label>
                        <select id="schedule-category" className="w-full border rounded-md p-2 mt-1">
                          <option>Wildlife</option>
                          <option>Nature</option>
                          <option>Culture</option>
                          <option>Food</option>
                        </select>
                      </div>
                    </div>

                    <div>
                      <Label htmlFor="schedule-price">Ticket Price (USD)</Label>
                      <Input id="schedule-price" type="number" placeholder="0 for free" />
                      <p className="text-xs text-gray-500 mt-1">
                        Users can pre-register and you'll receive 80% after platform fees
                      </p>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <div className="flex items-center gap-2 mb-2">
                        <Bell className="w-4 h-4 text-blue-600" />
                        <h4 className="font-semibold text-blue-900 text-sm">Reminder Settings</h4>
                      </div>
                      <p className="text-xs text-blue-800">
                        Registered users will receive notifications 24hrs, 1hr, and 15min before your stream starts
                      </p>
                    </div>

                    <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                      <Calendar className="w-4 h-4 mr-2" />
                      Schedule Stream
                    </Button>
                  </CardContent>
                </Card>

                {/* Upcoming Scheduled Streams */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center justify-between">
                      <span className="flex items-center gap-2">
                        <Clock className="w-5 h-5 text-[#ff7e29]" />
                        Upcoming Streams
                      </span>
                      <span className="text-sm font-normal text-gray-600">3 scheduled</span>
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      {
                        title: "Sunset Safari Drive",
                        date: "Dec 20, 2025",
                        time: "6:00 PM",
                        registered: 45,
                        price: 15,
                      },
                      {
                        title: "Cooking Traditional Ugali",
                        date: "Dec 22, 2025",
                        time: "2:00 PM",
                        registered: 28,
                        price: 10,
                      },
                      {
                        title: "Beach Walk at Dawn",
                        date: "Dec 25, 2025",
                        time: "6:30 AM",
                        registered: 67,
                        price: 5,
                      },
                    ].map((stream, i) => (
                      <div key={i} className="border rounded-lg p-4 space-y-3">
                        <div>
                          <h4 className="font-semibold text-lg">{stream.title}</h4>
                          <div className="flex items-center gap-4 text-sm text-gray-600 mt-1">
                            <span className="flex items-center gap-1">
                              <Calendar className="w-4 h-4" />
                              {stream.date}
                            </span>
                            <span className="flex items-center gap-1">
                              <Clock className="w-4 h-4" />
                              {stream.time}
                            </span>
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t">
                          <div>
                            <p className="text-sm text-gray-600">
                              <Users className="w-4 h-4 inline mr-1 text-[#ff7e29]" />
                              {stream.registered} registered
                            </p>
                            <p className="text-sm font-semibold text-[#ff7e29] mt-1">
                              Expected: ${stream.registered * stream.price * 0.8}
                            </p>
                          </div>
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm">
                              <Settings className="w-4 h-4" />
                            </Button>
                            <Button size="sm" className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                              Go Live
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}

                    <Button variant="outline" className="w-full bg-transparent">
                      View All Scheduled Streams
                    </Button>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>

            <TabsContent value="go-live" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Radio className="w-5 h-5 text-[#ff7e29]" />
                    Start a Live Stream
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="stream-title">Stream Title</Label>
                      <Input id="stream-title" placeholder="e.g., Live Safari Drive Through Maasai Mara" />
                    </div>

                    <div>
                      <Label htmlFor="stream-description">Description</Label>
                      <Textarea
                        id="stream-description"
                        placeholder="Describe what viewers will experience..."
                        rows={4}
                      />
                    </div>

                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="stream-category">Category</Label>
                        <select id="stream-category" className="w-full border rounded-md p-2 mt-1">
                          <option>Wildlife</option>
                          <option>Nature</option>
                          <option>Culture</option>
                          <option>Food</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="stream-price">Price (USD)</Label>
                        <Input id="stream-price" type="number" placeholder="0 for free" />
                      </div>
                    </div>

                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h4 className="font-semibold mb-2 text-blue-900">Stream Settings</h4>
                      <p className="text-sm text-blue-800 mb-3">
                        Use your streaming software (OBS, Streamlabs) with these settings:
                      </p>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span className="text-blue-700">Server URL:</span>
                          <code className="bg-white px-2 py-1 rounded">rtmp://stream.jambo.com/live</code>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-blue-700">Stream Key:</span>
                          <code className="bg-white px-2 py-1 rounded">sk_live_xxxxxxxxxxxxx</code>
                        </div>
                      </div>
                    </div>

                    <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white text-lg py-6">
                      <Radio className="w-5 h-5 mr-2" />
                      Start Live Stream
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
                    Upload a Video
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center hover:border-[#ff7e29] transition-colors cursor-pointer">
                    <Upload className="w-12 h-12 text-gray-400 mx-auto mb-4" />
                    <p className="font-semibold mb-1">Click to upload or drag and drop</p>
                    <p className="text-sm text-gray-600">MP4, MOV or AVI (max 2GB)</p>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="video-title">Video Title</Label>
                      <Input id="video-title" placeholder="e.g., Mount Kenya Sunrise Experience" />
                    </div>

                    <div>
                      <Label htmlFor="video-description">Description</Label>
                      <Textarea id="video-description" placeholder="Describe your video content..." rows={4} />
                    </div>

                    <div className="grid md:grid-cols-3 gap-4">
                      <div>
                        <Label htmlFor="video-category">Category</Label>
                        <select id="video-category" className="w-full border rounded-md p-2 mt-1">
                          <option>Wildlife</option>
                          <option>Nature</option>
                          <option>Culture</option>
                          <option>Food</option>
                        </select>
                      </div>

                      <div>
                        <Label htmlFor="video-price">Price (USD)</Label>
                        <Input id="video-price" type="number" placeholder="0 for free" />
                      </div>

                      <div>
                        <Label htmlFor="video-duration">Duration</Label>
                        <Input id="video-duration" placeholder="e.g., 45 min" />
                      </div>
                    </div>

                    <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">Upload Video</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="content" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Your Content Library</CardTitle>
                </CardHeader>
                <CardContent>
                  <Tabs defaultValue="videos">
                    <TabsList className="mb-6">
                      <TabsTrigger
                        value="videos"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        Videos
                      </TabsTrigger>
                      <TabsTrigger
                        value="streams"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        Past Streams
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="videos" className="space-y-4">
                      {[
                        { title: "Mount Kenya Sunrise", views: 1520, earnings: "$122", status: "Published" },
                        { title: "Nairobi City Night Tour", views: 890, earnings: "$71", status: "Published" },
                        { title: "Coffee Farm Tour", views: 234, earnings: "$19", status: "Processing" },
                      ].map((video, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-24 h-16 bg-gray-200 rounded"></div>
                            <div>
                              <h4 className="font-semibold">{video.title}</h4>
                              <p className="text-sm text-gray-600">
                                {video.views} views • {video.earnings}
                              </p>
                            </div>
                          </div>
                          <div className="flex items-center gap-2">
                            <span
                              className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                video.status === "Published"
                                  ? "bg-green-100 text-green-700"
                                  : "bg-yellow-100 text-yellow-700"
                              }`}
                            >
                              {video.status}
                            </span>
                            <Button variant="outline" size="sm">
                              <Settings className="w-4 h-4" />
                            </Button>
                          </div>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="streams" className="space-y-4">
                      {[
                        { title: "Live Safari Drive", date: "Dec 15, 2025", viewers: 456, earnings: "$91" },
                        { title: "Cooking Class", date: "Dec 14, 2025", viewers: 234, earnings: "$47" },
                        { title: "Beach Walk", date: "Dec 12, 2025", viewers: 178, earnings: "$36" },
                      ].map((stream, i) => (
                        <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                          <div className="flex items-center gap-4">
                            <div className="w-24 h-16 bg-gray-200 rounded"></div>
                            <div>
                              <h4 className="font-semibold">{stream.title}</h4>
                              <p className="text-sm text-gray-600">
                                {stream.date} • {stream.viewers} peak viewers
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-bold text-[#ff7e29]">{stream.earnings}</p>
                            <Button variant="outline" size="sm" className="mt-2 bg-transparent">
                              View Analytics
                            </Button>
                          </div>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="referrals" className="space-y-6">
              <h2 className="text-2xl font-bold">Referrals Dashboard</h2>

              <Card>
                <CardHeader>
                  <CardTitle>Your Referral Links</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                    <h4 className="font-semibold mb-2">How Referrals Work</h4>
                    <ul className="text-sm text-gray-700 space-y-1">
                      <li>• Share your unique referral link for each experience</li>
                      <li>• Earn 10% commission on every booking made through your link</li>
                      <li>• Track clicks, conversions, and earnings in real-time</li>
                    </ul>
                  </div>

                  {[
                    { experience: "Safari Drive", clicks: 234, bookings: 12, earnings: 45 },
                    { experience: "Cooking Class", clicks: 156, bookings: 8, earnings: 28 },
                    { experience: "Beach Walk", clicks: 89, bookings: 5, earnings: 15 },
                  ].map((ref, i) => (
                    <div key={i} className="border rounded-lg p-4">
                      <div className="flex items-start justify-between mb-3">
                        <div>
                          <h4 className="font-semibold">{ref.experience}</h4>
                          <code className="text-xs bg-gray-100 px-2 py-1 rounded mt-1 block">
                            jambo.com/exp?ref=host_{ref.experience.toLowerCase().replace(/\s/g, "_")}
                          </code>
                        </div>
                        <Button size="sm" variant="outline">
                          Copy Link
                        </Button>
                      </div>
                      <div className="grid grid-cols-3 gap-4 pt-3 border-t">
                        <div>
                          <p className="text-xs text-gray-600">Clicks</p>
                          <p className="text-lg font-bold">{ref.clicks}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Bookings</p>
                          <p className="text-lg font-bold text-green-600">{ref.bookings}</p>
                        </div>
                        <div>
                          <p className="text-xs text-gray-600">Earned</p>
                          <p className="text-lg font-bold text-[#ff7e29]">${ref.earnings}</p>
                        </div>
                      </div>
                    </div>
                  ))}

                  <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                    Generate New Referral Link
                  </Button>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <BarChart3 className="w-5 h-5 text-[#ff7e29]" />
                      Revenue Analytics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">This Week</span>
                        <span className="font-bold text-[#ff7e29]">$287</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">This Month</span>
                        <span className="font-bold text-[#ff7e29]">$1,245</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">All Time</span>
                        <span className="font-bold text-[#ff7e29]">$8,923</span>
                      </div>
                      <div className="pt-4 border-t">
                        <p className="text-sm text-gray-600 mb-2">Commission Rate: 20%</p>
                        <p className="text-sm text-gray-600">Your Net Earnings: $7,138</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <TrendingUp className="w-5 h-5 text-[#ff7e29]" />
                      Engagement Metrics
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Avg. Watch Time</span>
                        <span className="font-bold">42 min</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Avg. Live Viewers</span>
                        <span className="font-bold">187</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Overall Rating</span>
                        <span className="font-bold text-[#ff7e29]">4.8 ⭐</span>
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Subscriber Growth</span>
                        <span className="font-bold text-green-600">+15%</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Most Popular Content</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    {[
                      { title: "Live Safari Drive", type: "Stream", views: 2345, rating: 4.9 },
                      { title: "Mount Kenya Sunrise", type: "Video", views: 1520, rating: 5.0 },
                      { title: "Cooking Class", type: "Stream", views: 1234, rating: 4.8 },
                    ].map((item, i) => (
                      <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <h4 className="font-semibold">{item.title}</h4>
                          <p className="text-sm text-gray-600">
                            {item.type} • {item.views} views
                          </p>
                        </div>
                        <div className="text-right">
                          <span className="font-bold text-[#ff7e29]">{item.rating} ⭐</span>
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
