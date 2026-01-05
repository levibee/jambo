"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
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
  Star,
  Car,
  Gift,
  TrendingUp,
  Download,
} from "lucide-react"
import Link from "next/link"

export default function UserDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const recentActivities = [
    {
      id: 1,
      type: "transfer",
      title: "Airport Transfer Completed",
      date: "Dec 15, 2025",
      amount: 45,
    },
    {
      id: 2,
      type: "experience",
      title: "Watched: Safari Virtual Tour",
      date: "Dec 14, 2025",
      amount: 15,
    },
    {
      id: 3,
      type: "transfer",
      title: "CBD to Karen Ride",
      date: "Dec 12, 2025",
      amount: 30,
    },
  ]

  const savedExperiences = [
    {
      id: 1,
      title: "Mount Kenya Hike",
      image: "/mount-kenya-sunrise.jpg",
      price: 120,
      rating: 4.9,
    },
    {
      id: 2,
      title: "Maasai Village Tour",
      image: "/maasai-dance.jpg",
      price: 45,
      rating: 4.8,
    },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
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
            <Link href="/contact" className="text-gray-600 hover:text-[#ff7e29]">
              Contact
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
        <aside className="w-64 bg-white rounded-lg shadow-sm p-4 h-fit sticky top-24">
          <nav className="space-y-2">
            {[
              { icon: Calendar, label: "Dashboard", value: "overview" },
              { icon: TrendingUp, label: "Activity History", value: "activity" },
              { icon: Heart, label: "Saved Items", value: "saved" },
              { icon: CreditCard, label: "Payment Methods", value: "payments" },
              { icon: Award, label: "Rewards", value: "rewards" },
              { icon: User, label: "Profile Settings", value: "profile" },
              { icon: HelpCircle, label: "Help & Support", value: "support" },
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

        <main className="flex-1">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h1 className="text-3xl font-bold">Welcome Back!</h1>
                  <Button className="bg-[#ff7e29] hover:bg-[#ff9548] text-white">
                    <Calendar className="w-4 h-4 mr-2" />
                    Book Transfer
                  </Button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Total Rides</div>
                      <div className="text-3xl font-bold text-[#ff7e29]">24</div>
                      <div className="text-xs text-gray-500 mt-1">This month: 5</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Experiences</div>
                      <div className="text-3xl font-bold">12</div>
                      <div className="text-xs text-gray-500 mt-1">Watched & Attended</div>
                    </CardContent>
                  </Card>
                  <Card>
                    <CardContent className="pt-6">
                      <div className="text-sm text-gray-600 mb-1">Reward Points</div>
                      <div className="text-3xl font-bold text-[#ff7e29]">850</div>
                      <div className="text-xs text-gray-500 mt-1">$42.50 value</div>
                    </CardContent>
                  </Card>
                </div>

                <Card>
                  <CardHeader>
                    <CardTitle>Recent Activity</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {recentActivities.map((activity) => (
                      <div key={activity.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                        <div className="flex items-center gap-3">
                          {activity.type === "transfer" ? (
                            <Car className="w-5 h-5 text-[#ff7e29]" />
                          ) : (
                            <Video className="w-5 h-5 text-[#ff7e29]" />
                          )}
                          <div>
                            <p className="font-semibold text-sm">{activity.title}</p>
                            <p className="text-xs text-gray-600">{activity.date}</p>
                          </div>
                        </div>
                        <span className="font-bold">${activity.amount}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Quick Actions</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                      <Button variant="outline" className="h-24 flex-col bg-transparent">
                        <Car className="w-6 h-6 mb-2 text-[#ff7e29]" />
                        <span className="text-xs">Book Ride</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex-col bg-transparent">
                        <Video className="w-6 h-6 mb-2 text-[#ff7e29]" />
                        <span className="text-xs">Browse Tours</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex-col bg-transparent">
                        <Download className="w-6 h-6 mb-2 text-[#ff7e29]" />
                        <span className="text-xs">Receipts</span>
                      </Button>
                      <Button variant="outline" className="h-24 flex-col bg-transparent">
                        <Gift className="w-6 h-6 mb-2 text-[#ff7e29]" />
                        <span className="text-xs">Rewards</span>
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </div>
            )}

            {activeTab === "saved" && (
              <div className="space-y-6">
                <h1 className="text-3xl font-bold">Saved Experiences</h1>
                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
                  {savedExperiences.map((exp) => (
                    <Card key={exp.id} className="overflow-hidden">
                      <img src={exp.image || "/placeholder.svg"} alt={exp.title} className="w-full h-48 object-cover" />
                      <CardContent className="pt-4">
                        <h3 className="font-bold mb-2">{exp.title}</h3>
                        <div className="flex items-center justify-between">
                          <span className="text-[#ff7e29] font-bold">From ${exp.price}</span>
                          <span className="flex items-center gap-1 text-sm">
                            <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                            {exp.rating}
                          </span>
                        </div>
                        <Button className="w-full mt-4 bg-[#ff7e29] hover:bg-[#ff9548] text-white">Book Now</Button>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </motion.div>
        </main>
      </div>
    </div>
  )
}
