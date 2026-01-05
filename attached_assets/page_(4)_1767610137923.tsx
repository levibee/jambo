"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Calendar,
  Video,
  CreditCard,
  Heart,
  Award,
  HelpCircle,
  Bell,
  User,
  LogOut,
  Play,
  Star,
  Clock,
  Car,
  MapPin,
  Plane,
  Download,
  Gift,
} from "lucide-react"
import Link from "next/link"

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [dashboardSection, setDashboardSection] = useState<"travel" | "experiences">("travel")

  const upcomingTravels = [
    {
      id: 1,
      from: "Nairobi Airport (JKIA)",
      to: "Westlands Hotel",
      date: "Dec 20, 2025",
      time: "3:30 PM",
      vehicle: "Toyota Sedan",
      fare: 45,
      status: "confirmed",
    },
    {
      id: 2,
      from: "CBD Office",
      to: "Jomo Kenyatta Airport",
      date: "Dec 25, 2025",
      time: "6:00 AM",
      vehicle: "Mercedes Luxury",
      fare: 55,
      status: "pending",
    },
  ]

  const pastTravels = [
    {
      id: 1,
      from: "Karen Residence",
      to: "Nairobi CBD",
      date: "Dec 10, 2025",
      rating: 5,
      fare: 35,
    },
    {
      id: 2,
      from: "Airport",
      to: "Hotel",
      date: "Dec 5, 2025",
      rating: 4,
      fare: 40,
    },
  ]

  const upcomingExperiences = [
    {
      id: 1,
      title: "Sunset Yoga Session",
      type: "Live Stream",
      date: "Dec 20, 2025",
      time: "6:00 PM",
      status: "confirmed",
      host: "Sarah Wellness",
    },
    {
      id: 2,
      title: "Nairobi National Park Safari",
      type: "Physical Tour",
      date: "Dec 22, 2025",
      time: "9:00 AM",
      status: "with-transfer",
      transferFare: 45,
      host: "Wildlife Adventures",
    },
  ]

  const pastExperiences = [
    {
      id: 1,
      title: "Karura Forest Biking",
      date: "Dec 10, 2025",
      rating: 5,
      thumbnail: "/karura-forest-biking.jpg",
    },
    {
      id: 2,
      title: "Virtual Cooking Class",
      date: "Dec 5, 2025",
      rating: 4,
      thumbnail: "/cooking-scene.png",
    },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      {/* Top Navigation */}
      <header className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <Link href="/">
            <h1 className="text-2xl font-bold text-[#ff7e29] cursor-pointer">JAMBO</h1>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link href="/" className="text-gray-600 hover:text-[#ff7e29]">
              Home
            </Link>
            <Link href="/adventures" className="text-gray-600 hover:text-[#ff7e29]">
              Experiences
            </Link>
            <Link href="/virtual-subscriptions" className="text-gray-600 hover:text-[#ff7e29]">
              Subscriptions
            </Link>
          </nav>
          <div className="flex items-center gap-4">
            <Button variant="ghost" size="icon">
              <Bell className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-6 py-8 flex gap-6">
        {/* Sidebar */}
        <aside className="w-64 bg-white rounded-lg shadow-sm p-4 h-fit sticky top-24">
          <nav className="space-y-2">
            {[
              { icon: Calendar, label: "Dashboard Overview", value: "overview" },
              { icon: Calendar, label: "Upcoming Activities", value: "upcoming" },
              { icon: Video, label: "Past Activities", value: "past" },
              { icon: Play, label: "Video Library", value: "library" },
              { icon: CreditCard, label: "Payments & Subscriptions", value: "payments" },
              { icon: Heart, label: "Wishlist", value: "wishlist" },
              { icon: Award, label: "Rewards / Badges", value: "rewards" },
              { icon: HelpCircle, label: "Support", value: "support" },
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
            <Tabs value={dashboardSection} onValueChange={(v) => setDashboardSection(v as any)} className="mb-6">
              <TabsList className="grid w-full max-w-md grid-cols-2 bg-white">
                <TabsTrigger value="travel" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                  <Car className="w-4 h-4 mr-2" />
                  Jambo Travel
                </TabsTrigger>
                <TabsTrigger
                  value="experiences"
                  className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                >
                  <Video className="w-4 h-4 mr-2" />
                  Jambo Experiences
                </TabsTrigger>
              </TabsList>
            </Tabs>

            {activeTab === "overview" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Dashboard Overview</h1>

                {dashboardSection === "travel" ? (
                  <>
                    {/* Travel Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Next Trip</div>
                          <div className="text-2xl font-bold">Dec 20</div>
                          <div className="text-xs text-gray-500 mt-1">Airport Pickup</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Total Trips</div>
                          <div className="text-2xl font-bold text-[#ff7e29]">12</div>
                          <div className="text-xs text-gray-500 mt-1">This month</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Travel Points</div>
                          <div className="text-2xl font-bold text-[#ff7e29]">350</div>
                          <div className="text-xs text-gray-500 mt-1">Free ride at 500pts</div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Upcoming Transfers */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Upcoming Transfers</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        {upcomingTravels.map((travel) => (
                          <div key={travel.id} className="p-4 bg-gray-50 rounded-lg">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-2">
                                  <MapPin className="w-4 h-4 text-[#ff7e29]" />
                                  <span className="font-semibold">{travel.from}</span>
                                </div>
                                <div className="flex items-center gap-2 mb-2">
                                  <Plane className="w-4 h-4 text-gray-500" />
                                  <span className="font-semibold">{travel.to}</span>
                                </div>
                                <div className="flex items-center gap-4 text-sm text-gray-600">
                                  <span>{travel.date}</span>
                                  <span>{travel.time}</span>
                                  <span className="text-[#ff7e29] font-semibold">${travel.fare}</span>
                                </div>
                              </div>
                              <Badge variant={travel.status === "confirmed" ? "default" : "secondary"}>
                                {travel.status}
                              </Badge>
                            </div>
                            <div className="flex items-center gap-2 text-sm text-gray-600">
                              <Car className="w-4 h-4" />
                              <span>{travel.vehicle}</span>
                            </div>
                          </div>
                        ))}
                      </CardContent>
                    </Card>

                    {/* Travel Stats */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <Card>
                        <CardHeader>
                          <CardTitle>Recent Trips</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          {pastTravels.map((travel) => (
                            <div
                              key={travel.id}
                              className="flex items-center justify-between p-3 bg-gray-50 rounded-lg"
                            >
                              <div>
                                <p className="font-semibold text-sm">{travel.from}</p>
                                <p className="text-xs text-gray-600">{travel.date}</p>
                                <div className="flex items-center gap-1 mt-1">
                                  {Array.from({ length: travel.rating }).map((_, i) => (
                                    <Star key={i} className="w-3 h-3 fill-[#ff7e29] text-[#ff7e29]" />
                                  ))}
                                </div>
                              </div>
                              <span className="font-bold">${travel.fare}</span>
                            </div>
                          ))}
                        </CardContent>
                      </Card>

                      <Card>
                        <CardHeader>
                          <CardTitle>Rewards & Benefits</CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-3">
                          <div className="p-3 bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white rounded-lg">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold">Loyalty Status</span>
                              <Award className="w-5 h-5" />
                            </div>
                            <p className="text-2xl font-bold">Gold Member</p>
                            <p className="text-xs opacity-90 mt-1">10% off all rides</p>
                          </div>
                          <div className="p-3 bg-gray-50 rounded-lg">
                            <div className="flex items-center justify-between">
                              <div>
                                <p className="text-sm font-semibold">Referral Bonus</p>
                                <p className="text-xs text-gray-600">Invite friends, get $10</p>
                              </div>
                              <Gift className="w-5 h-5 text-[#ff7e29]" />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </div>
                  </>
                ) : (
                  <>
                    {/* Quick Overview Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Active Subscription</div>
                          <div className="text-2xl font-bold text-[#ff7e29]">Premium</div>
                          <div className="text-xs text-gray-500 mt-1">Renewal: Oct 19, 2025</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Upcoming Experience</div>
                          <div className="text-2xl font-bold">Sunset Yoga</div>
                          <div className="text-xs text-gray-500 mt-1">Live Stream</div>
                        </CardContent>
                      </Card>
                      <Card>
                        <CardContent className="pt-6">
                          <div className="text-sm text-gray-600 mb-1">Rewards Points</div>
                          <div className="text-2xl font-bold text-[#ff7e29]">450 pts</div>
                          <div className="text-xs text-gray-500 mt-1">Earn more rewards</div>
                        </CardContent>
                      </Card>
                    </div>

                    {/* Upcoming Live Streams */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Upcoming Live Streams</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h3 className="font-semibold">Sunset Yoga Session</h3>
                            <p className="text-sm text-gray-600">Starts in 2 hours</p>
                            <p className="text-xs text-gray-500">by Sarah Wellness</p>
                          </div>
                          <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">Join Stream</Button>
                        </div>
                        <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                          <div>
                            <h3 className="font-semibold">Nairobi National Park Safari</h3>
                            <p className="text-sm text-gray-600">Tomorrow at 9:00 AM</p>
                            <p className="text-xs text-gray-500">by Wildlife Adventures</p>
                          </div>
                          <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">View Details</Button>
                        </div>
                      </CardContent>
                    </Card>

                    {/* Past Experiences */}
                    <Card>
                      <CardHeader>
                        <CardTitle>Recent Experiences</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                          {pastExperiences.map((exp) => (
                            <div key={exp.id} className="flex gap-4 p-3 bg-gray-50 rounded-lg">
                              <img
                                src={exp.thumbnail || "/placeholder.svg"}
                                alt={exp.title}
                                className="w-24 h-24 object-cover rounded"
                              />
                              <div className="flex-1">
                                <h3 className="font-semibold mb-1">{exp.title}</h3>
                                <p className="text-sm text-gray-600 mb-2">{exp.date}</p>
                                <div className="flex items-center gap-1">
                                  {Array.from({ length: exp.rating }).map((_, i) => (
                                    <Star key={i} className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                                  ))}
                                </div>
                              </div>
                            </div>
                          ))}
                        </div>
                      </CardContent>
                    </Card>
                  </>
                )}
              </div>
            )}

            {activeTab === "upcoming" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Upcoming Activities</h1>

                {dashboardSection === "experiences" ? (
                  <div className="grid gap-4">
                    {upcomingExperiences.map((exp) => (
                      <Card key={exp.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-2">
                                <h3 className="text-xl font-semibold">{exp.title}</h3>
                                <Badge variant="secondary">{exp.type}</Badge>
                                {exp.status === "with-transfer" && (
                                  <Badge className="bg-green-100 text-green-700">With Transfer</Badge>
                                )}
                              </div>
                              <p className="text-sm text-gray-600 mb-2">Hosted by {exp.host}</p>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
                                <span className="flex items-center gap-1">
                                  <Calendar className="w-4 h-4" />
                                  {exp.date}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Clock className="w-4 h-4" />
                                  {exp.time}
                                </span>
                              </div>
                              {exp.status === "with-transfer" && (
                                <p className="text-sm text-gray-600">
                                  Transfer included: <span className="font-semibold">${exp.transferFare}</span>
                                </p>
                              )}
                            </div>
                            <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">View Details</Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {upcomingTravels.map((travel) => (
                      <Card key={travel.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-3">
                                <h3 className="text-xl font-semibold">Transfer Booking</h3>
                                <Badge variant={travel.status === "confirmed" ? "default" : "secondary"}>
                                  {travel.status}
                                </Badge>
                              </div>
                              <div className="space-y-2 mb-3">
                                <div className="flex items-center gap-2">
                                  <MapPin className="w-4 h-4 text-[#ff7e29]" />
                                  <span className="text-sm font-semibold">{travel.from}</span>
                                </div>
                                <div className="flex items-center gap-2">
                                  <Plane className="w-4 h-4 text-gray-500" />
                                  <span className="text-sm font-semibold">{travel.to}</span>
                                </div>
                              </div>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-2">
                                <span>
                                  {travel.date} at {travel.time}
                                </span>
                                <span className="flex items-center gap-1">
                                  <Car className="w-4 h-4" />
                                  {travel.vehicle}
                                </span>
                              </div>
                              <p className="text-lg font-bold text-[#ff7e29]">${travel.fare}</p>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">Modify</Button>
                              <Button variant="outline">Cancel</Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "past" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Past Activities</h1>

                {dashboardSection === "experiences" ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {pastExperiences.map((exp) => (
                      <Card key={exp.id}>
                        <CardContent className="pt-6">
                          <div className="flex gap-4">
                            <img
                              src={exp.thumbnail || "/placeholder.svg"}
                              alt={exp.title}
                              className="w-32 h-32 object-cover rounded"
                            />
                            <div className="flex-1">
                              <h3 className="font-semibold mb-2">{exp.title}</h3>
                              <p className="text-sm text-gray-600 mb-2">{exp.date}</p>
                              <div className="flex items-center gap-1 mb-3">
                                {Array.from({ length: exp.rating }).map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                                ))}
                              </div>
                              <Button variant="outline" size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Download Certificate
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                ) : (
                  <div className="grid gap-4">
                    {pastTravels.map((travel) => (
                      <Card key={travel.id}>
                        <CardContent className="pt-6">
                          <div className="flex items-start justify-between">
                            <div className="flex-1">
                              <h3 className="text-lg font-semibold mb-2">{travel.from}</h3>
                              <p className="text-sm text-gray-600 mb-2">{travel.date}</p>
                              <div className="flex items-center gap-1 mb-2">
                                {Array.from({ length: travel.rating }).map((_, i) => (
                                  <Star key={i} className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                                ))}
                              </div>
                              <p className="font-bold text-[#ff7e29]">${travel.fare}</p>
                            </div>
                            <div className="flex flex-col gap-2">
                              <Button variant="outline" size="sm">
                                Book Again
                              </Button>
                              <Button variant="outline" size="sm">
                                <Download className="w-4 h-4 mr-2" />
                                Receipt
                              </Button>
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </div>
            )}

            {activeTab === "library" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Video Library</h1>
                <p className="text-gray-600">Access all your purchased and subscribed videos here.</p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {[1, 2, 3].map((i) => (
                    <Card key={i} className="overflow-hidden">
                      <img
                        src="/placeholder.svg?height=200&width=400"
                        alt="Video thumbnail"
                        className="w-full h-48 object-cover"
                      />
                      <CardContent className="pt-4">
                        <h3 className="font-semibold mb-2">Experience Video {i}</h3>
                        <p className="text-sm text-gray-600 mb-3">Duration: 45 mins</p>
                        <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                          <Play className="w-4 h-4 mr-2" />
                          Watch Now
                        </Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "payments" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Payments & Subscriptions</h1>

                <Card>
                  <CardHeader>
                    <CardTitle>Active Subscriptions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="p-4 bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white rounded-lg">
                      <div className="flex items-center justify-between mb-2">
                        <h3 className="text-xl font-bold">Premium Plan</h3>
                        <Badge className="bg-white text-[#ff7e29]">Active</Badge>
                      </div>
                      <p className="text-sm opacity-90 mb-1">Next billing: Oct 19, 2025</p>
                      <p className="text-2xl font-bold">$29.99/month</p>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Transactions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold">Nairobi Safari Experience</p>
                          <p className="text-sm text-gray-600">Dec 15, 2025 • Experience Booking</p>
                        </div>
                        <span className="font-bold">$105</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold">Airport Transfer</p>
                          <p className="text-sm text-gray-600">Dec 10, 2025 • Transfer Service</p>
                        </div>
                        <span className="font-bold">$45</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div>
                          <p className="font-semibold">Premium Subscription</p>
                          <p className="text-sm text-gray-600">Dec 1, 2025 • Monthly Subscription</p>
                        </div>
                        <span className="font-bold">$29.99</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Spending Summary</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Total Spent (Experiences)</p>
                        <p className="text-2xl font-bold text-[#ff7e29]">$450</p>
                      </div>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-1">Total Spent (Travel)</p>
                        <p className="text-2xl font-bold text-[#ff7e29]">$280</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "wishlist" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Wishlist / Saved Activities</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {[
                    { title: "Mount Kenya Sunrise Hike", type: "Physical Tour", price: 120 },
                    { title: "Virtual Maasai Culture Class", type: "Live Stream", price: 15 },
                    { title: "Diani Beach Day Trip", type: "Physical Tour", price: 95 },
                  ].map((item, i) => (
                    <Card key={i}>
                      <CardContent className="pt-6">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <h3 className="text-lg font-semibold mb-1">{item.title}</h3>
                            <Badge variant="secondary" className="mb-2">
                              {item.type}
                            </Badge>
                            <p className="text-xl font-bold text-[#ff7e29]">${item.price}</p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                              Book Now
                            </Button>
                            <Button size="sm" variant="outline">
                              <Heart className="w-4 h-4 fill-red-500 text-red-500" />
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "rewards" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Rewards & Badges</h1>
                <Card>
                  <CardContent className="pt-6">
                    <div className="text-center mb-6">
                      <div className="text-5xl font-bold text-[#ff7e29] mb-2">
                        {dashboardSection === "experiences" ? "450" : "350"}
                      </div>
                      <p className="text-gray-600">Total Reward Points</p>
                    </div>
                    <div className="grid grid-cols-3 gap-4 mb-6">
                      {dashboardSection === "experiences"
                        ? ["Explorer", "Adventurer", "Local Expert"].map((badge, i) => (
                            <div key={i} className="text-center p-4 bg-gray-50 rounded-lg">
                              <Award className="w-12 h-12 text-[#ff7e29] mx-auto mb-2" />
                              <p className="text-sm font-semibold">{badge}</p>
                            </div>
                          ))
                        : ["Frequent Traveler", "Road Warrior", "Gold Member"].map((badge, i) => (
                            <div key={i} className="text-center p-4 bg-gray-50 rounded-lg">
                              <Award className="w-12 h-12 text-[#ff7e29] mx-auto mb-2" />
                              <p className="text-sm font-semibold">{badge}</p>
                            </div>
                          ))}
                    </div>
                    <div className="p-4 bg-gradient-to-r from-[#ff7e29] to-[#ff9548] text-white rounded-lg">
                      <h3 className="font-bold mb-2">Redeem Your Points</h3>
                      <p className="text-sm mb-3">Use your points for free experiences or transfers!</p>
                      <Button className="bg-white text-[#ff7e29] hover:bg-gray-100">Browse Rewards</Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "support" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Support</h1>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <Card>
                    <CardHeader>
                      <CardTitle>Contact Support</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button className="w-full justify-start bg-transparent" variant="outline">
                        <HelpCircle className="w-4 h-4 mr-2" />
                        FAQ & Help Center
                      </Button>
                      <Button className="w-full justify-start bg-transparent" variant="outline">
                        <User className="w-4 h-4 mr-2" />
                        Live Chat Support
                      </Button>
                      <Button className="w-full justify-start bg-transparent" variant="outline">
                        Email: support@jambo.com
                      </Button>
                    </CardContent>
                  </Card>

                  <Card>
                    <CardHeader>
                      <CardTitle>Recent Tickets</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-3">
                        <div className="p-3 bg-gray-50 rounded-lg">
                          <div className="flex items-center justify-between mb-1">
                            <p className="font-semibold text-sm">Booking Issue #1234</p>
                            <Badge className="bg-green-100 text-green-700">Resolved</Badge>
                          </div>
                          <p className="text-xs text-gray-600">Dec 10, 2025</p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
