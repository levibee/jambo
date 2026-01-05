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
  Calendar,
  Video,
  CreditCard,
  Heart,
  Award,
  Bell,
  Car,
  MapPin,
  Plane,
  Gift,
  Star,
  Clock,
  Play,
  Download
} from "lucide-react"

export default function ClientDashboard() {
  const [dashboardSection, setDashboardSection] = useState<"travel" | "experiences">("travel")

  const upcomingTravels = [
    { id: 1, from: "Nairobi Airport (JKIA)", to: "Westlands Hotel", date: "Dec 20, 2025", time: "3:30 PM", vehicle: "Toyota Sedan", fare: 45, status: "Confirmed" },
  ]

  const upcomingExperiences = [
    { id: 1, title: "Maasai Mara Virtual Safari", type: "Live Stream", date: "Dec 22, 2025", time: "6:00 PM", host: "Guide David" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <div>
              <h1 className="text-3xl font-bold">My Journey</h1>
              <p className="text-gray-500">Manage your trips and experiences</p>
            </div>
            <Tabs value={dashboardSection} onValueChange={(v) => setDashboardSection(v as any)} className="bg-white p-1 rounded-xl shadow-sm border">
              <TabsList className="grid w-[400px] grid-cols-2">
                <TabsTrigger value="travel" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white rounded-lg">
                  <Car className="w-4 h-4 mr-2" /> Jambo Travel
                </TabsTrigger>
                <TabsTrigger value="experiences" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white rounded-lg">
                  <Video className="w-4 h-4 mr-2" /> Jambo Experiences
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Total Bookings</p>
                <p className="text-3xl font-bold text-[#ff7e29]">36</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Experience Time</p>
                <p className="text-3xl font-bold">128 hrs</p>
              </CardContent>
            </Card>
            <Card className="border-none shadow-sm">
              <CardContent className="p-6">
                <p className="text-sm text-gray-500 mb-1">Loyalty Points</p>
                <p className="text-3xl font-bold text-[#ff7e29]">2,450</p>
              </CardContent>
            </Card>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 space-y-6">
              <Card className="border-none shadow-sm">
                <CardHeader><CardTitle className="text-lg flex items-center gap-2">
                  {dashboardSection === 'travel' ? <Car className="w-5 h-5 text-[#ff7e29]" /> : <Video className="w-5 h-5 text-[#ff7e29]" />}
                  Upcoming {dashboardSection === 'travel' ? 'Transfers' : 'Experiences'}
                </CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  {dashboardSection === 'travel' ? (
                    upcomingTravels.map(trf => (
                      <div key={trf.id} className="p-6 bg-orange-50/50 border border-orange-100 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-bold text-[#ff7e29]">
                            <MapPin className="w-4 h-4" /> {trf.from} → {trf.to}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {trf.date}</span>
                            <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {trf.time}</span>
                            <span className="flex items-center gap-1"><Car className="w-3 h-3" /> {trf.vehicle}</span>
                          </div>
                        </div>
                        <div className="flex items-center gap-3 w-full sm:w-auto">
                          <Button variant="outline" className="flex-1 sm:flex-none h-9">Modify</Button>
                          <Button className="flex-1 sm:flex-none bg-[#ff7e29] h-9">View Details</Button>
                        </div>
                      </div>
                    ))
                  ) : (
                    upcomingExperiences.map(exp => (
                      <div key={exp.id} className="p-6 bg-purple-50/50 border border-purple-100 rounded-2xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                        <div className="space-y-2">
                          <div className="flex items-center gap-2 text-sm font-bold text-purple-700">
                            <Video className="w-4 h-4" /> {exp.title}
                          </div>
                          <div className="flex items-center gap-4 text-xs text-gray-500">
                            <span>{exp.date} • {exp.time}</span>
                            <span>Host: {exp.host}</span>
                          </div>
                        </div>
                        <Button className="w-full sm:w-auto bg-purple-600 hover:bg-purple-700 h-9">Watch Live</Button>
                      </div>
                    ))
                  )}
                </CardContent>
              </Card>

              <div className="grid sm:grid-cols-2 gap-6">
                <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-md">Quick Actions</CardTitle></CardHeader>
                  <CardContent className="grid grid-cols-2 gap-3">
                    <Button variant="outline" className="flex-col h-20 gap-2 border-dashed"><Car className="w-5 h-5" /> Travel</Button>
                    <Button variant="outline" className="flex-col h-20 gap-2 border-dashed"><Video className="w-5 h-5" /> Experience</Button>
                  </CardContent>
                </Card>
                <Card className="border-none shadow-sm">
                  <CardHeader><CardTitle className="text-md">Rewards</CardTitle></CardHeader>
                  <CardContent>
                    <div className="flex items-center justify-between p-3 bg-gray-50 rounded-xl mb-3">
                      <span className="text-xs font-bold">Points Balance</span>
                      <span className="text-lg font-black text-[#ff7e29]">2,450</span>
                    </div>
                    <Button variant="outline" className="w-full h-9 text-xs">Redeem Rewards</Button>
                  </CardContent>
                </Card>
              </div>
            </div>

            <aside className="space-y-8">
              <Card className="border-none shadow-sm bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white overflow-hidden relative">
                <CardContent className="p-8 relative z-10">
                  <Award className="w-12 h-12 mb-4 opacity-50" />
                  <h3 className="text-2xl font-bold mb-2">Gold Member</h3>
                  <p className="text-sm opacity-90 mb-6">You're just 550 points away from Platinum status and free airport transfers!</p>
                  <div className="w-full h-2 bg-white/20 rounded-full mb-2">
                    <div className="h-full bg-white rounded-full w-[70%]" />
                  </div>
                  <p className="text-[10px] text-right">70% to next tier</p>
                </CardContent>
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-2xl" />
              </Card>

              <Card className="border-none shadow-sm">
                <CardHeader><CardTitle className="text-lg">Special Offers</CardTitle></CardHeader>
                <CardContent className="space-y-4">
                  <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 group cursor-pointer hover:shadow-md transition-all">
                    <p className="text-xs font-bold text-blue-700 mb-1 flex items-center justify-between">
                      PROMO CODE: JAMBO20 <Gift className="w-3 h-3" />
                    </p>
                    <p className="text-sm font-bold">20% Off Virtual Tours</p>
                    <p className="text-[10px] text-gray-500">Valid until Dec 31st</p>
                  </div>
                </CardContent>
              </Card>
            </aside>
          </div>
        </div>
      </div>
    </div>
  )
}