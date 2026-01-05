"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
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
} from "lucide-react"

export default function ClientDashboard() {
  const [dashboardSection, setDashboardSection] = useState<"travel" | "experiences">("travel")

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <Tabs value={dashboardSection} onValueChange={(v) => setDashboardSection(v as any)} className="mb-8">
            <TabsList className="grid w-full max-w-md grid-cols-2 bg-white p-1 rounded-xl">
              <TabsTrigger value="travel" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white rounded-lg">
                <Car className="w-4 h-4 mr-2" /> Jambo Travel
              </TabsTrigger>
              <TabsTrigger value="experiences" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white rounded-lg">
                <Video className="w-4 h-4 mr-2" /> Jambo Experiences
              </TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600">Total Rides</p>
                <p className="text-3xl font-bold text-[#ff7e29]">24</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600">Experiences</p>
                <p className="text-3xl font-bold">12</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <p className="text-sm text-gray-600">Reward Points</p>
                <p className="text-3xl font-bold text-[#ff7e29]">850</p>
              </CardContent>
            </Card>
          </div>

          <div className="mt-8 grid lg:grid-cols-2 gap-8">
            <Card>
              <CardHeader><CardTitle>Next Activity</CardTitle></CardHeader>
              <CardContent>
                <div className="p-4 bg-orange-50 border border-orange-100 rounded-2xl">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 bg-[#ff7e29] rounded-xl flex items-center justify-center text-white">
                      <Plane className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-lg">Airport Pickup</p>
                      <p className="text-sm text-gray-600">Dec 20, 2025 • 3:30 PM</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 text-sm font-medium">
                    <MapPin className="w-4 h-4 text-[#ff7e29]" /> JKIA → Westlands Hotel
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white">
              <CardContent className="p-8 flex flex-col justify-between h-full">
                <div>
                  <Award className="w-10 h-10 mb-4" />
                  <h3 className="text-2xl font-bold">Gold Member</h3>
                  <p className="opacity-90">Enjoy 10% off on all transfers and virtual tours.</p>
                </div>
                <Button className="mt-6 bg-white text-[#ff7e29] hover:bg-white/90 font-bold">View Rewards</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}