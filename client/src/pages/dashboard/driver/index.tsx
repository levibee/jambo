"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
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
  Video,
  MessageSquare,
} from "lucide-react"

export default function DriverDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [whatsappNumber, setWhatsappNumber] = useState("+254712345678")
  const [isEditingWhatsApp, setIsEditingWhatsApp] = useState(false)

  const earningsData = {
    todayEarnings: 5300,
    weekEarnings: 28900,
    monthEarnings: 87500,
    commissionRate: 20,
    tripsThisMonth: 58,
    averageRating: 4.8,
    experienceEarnings: 12000,
    totalExperiences: 8,
  }

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row gap-8">
            {/* Sidebar */}
            <aside className="w-full md:w-64 space-y-2">
              {[
                { id: "overview", label: "Overview", icon: TrendingUp },
                { id: "transfers", label: "My Transfers", icon: Car },
                { id: "experiences", label: "My Experiences", icon: Video },
                { id: "earnings", label: "Earnings", icon: DollarSign },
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
            </aside>

            {/* Main Content */}
            <main className="flex-1 space-y-6">
              <div className="flex items-center justify-between">
                <h1 className="text-3xl font-bold">Driver Dashboard</h1>
                <Badge className="bg-[#ff7e29] text-white text-lg px-4 py-1">Driver Partner</Badge>
              </div>

              <Card className="border-2 border-green-200">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-green-600" />
                    WhatsApp Notifications
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-gray-600">Receive instant booking requests on WhatsApp</p>
                  <div className="flex items-end gap-4">
                    <div className="flex-1">
                      <Label>WhatsApp Number</Label>
                      <Input
                        value={whatsappNumber}
                        onChange={(e) => setWhatsappNumber(e.target.value)}
                        disabled={!isEditingWhatsApp}
                        className="mt-1"
                      />
                    </div>
                    <Button onClick={() => setIsEditingWhatsApp(!isEditingWhatsApp)} variant={isEditingWhatsApp ? "default" : "outline"}>
                      {isEditingWhatsApp ? "Save" : "Update"}
                    </Button>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-sm text-gray-600">Month Earnings</p>
                    <p className="text-2xl font-bold text-[#ff7e29]">KES {earningsData.monthEarnings.toLocaleString()}</p>
                  </CardContent>
                </Card>
                <Card>
                  <CardContent className="p-6 text-center">
                    <p className="text-sm text-gray-600">Rating</p>
                    <p className="text-2xl font-bold text-yellow-500">{earningsData.averageRating} ★</p>
                  </CardContent>
                </Card>
              </div>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}