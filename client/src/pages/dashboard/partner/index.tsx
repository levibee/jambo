"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import {
  Car,
  TrendingUp,
  Wallet,
  Calendar,
  Clock,
  Briefcase,
  DollarSign,
  History,
  FileText,
  Plus,
  ArrowUpRight,
  Shield,
  MapPin,
  ChevronRight,
  BarChart3,
  LogOut,
  User,
  Settings
} from "lucide-react"

export default function PartnerDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = {
    totalRevenue: "284,500",
    monthlyEarnings: "45,200",
    activeVehicles: "4",
    totalTrips: "156"
  }

  const vehicles = [
    { id: 1, plate: "KDD 123X", model: "Toyota Prado", leasePrice: "15,000", trips: 42, status: "Active", earnings: "63,000" },
    { id: 2, plate: "KDE 456Y", model: "Toyota Hiace", leasePrice: "12,000", trips: 28, status: "In Maintenance", earnings: "33,600" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-2">
            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "fleet", label: "My Vehicles", icon: Car },
              { id: "payments", label: "Payments", icon: Wallet },
              { id: "profile", label: "Profile", icon: User },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id ? "bg-[#ff7e29] text-white shadow-lg" : "text-gray-700 hover:bg-white hover:shadow-sm"
                }`}
              >
                <tab.icon className="w-5 h-5" />
                <span className="font-medium">{tab.label}</span>
              </button>
            ))}
          </aside>

          <main className="flex-1 space-y-8">
            <div className="flex justify-between items-center">
              <div>
                <h1 className="text-3xl font-black text-gray-900">Partner Portal</h1>
                <p className="text-gray-500">Manage your fleet and earnings</p>
              </div>
              <Button className="bg-[#ff7e29] rounded-xl font-bold">
                <Plus className="w-4 h-4 mr-2" /> Register Vehicle
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { label: "Total Revenue", value: `KES ${stats.totalRevenue}`, icon: DollarSign, color: "text-green-600" },
                { label: "Active Vehicles", value: stats.activeVehicles, icon: Car, color: "text-blue-600" },
                { label: "Total Trips", value: stats.totalTrips, icon: Briefcase, color: "text-orange-600" },
                { label: "Monthly Earnings", value: `KES ${stats.monthlyEarnings}`, icon: TrendingUp, color: "text-[#ff7e29]" }
              ].map((stat, i) => (
                <Card key={i} className="border-none shadow-sm rounded-2xl bg-white">
                  <CardContent className="p-6">
                    <stat.icon className={`w-8 h-8 ${stat.color} mb-4 opacity-20`} />
                    <p className="text-sm text-gray-500 mb-1">{stat.label}</p>
                    <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            <Card className="border-none shadow-sm rounded-2xl bg-white">
              <CardHeader>
                <CardTitle className="text-lg font-black">Fleet Performance</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {vehicles.map((v) => (
                    <div key={v.id} className="p-4 rounded-xl bg-gray-50 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center">
                          <Car className="w-6 h-6 text-gray-400" />
                        </div>
                        <div>
                          <p className="font-black text-gray-900">{v.plate}</p>
                          <p className="text-xs text-gray-500">{v.model}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-8">
                        <div className="text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Lease/Day</p>
                          <p className="font-bold text-gray-900">KES {v.leasePrice}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Trips</p>
                          <p className="font-bold text-gray-900">{v.trips}</p>
                        </div>
                        <div className="text-center">
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Earnings</p>
                          <p className="font-bold text-green-600">KES {v.earnings}</p>
                        </div>
                        <Badge className={`${v.status === 'Active' ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'} border-none`}>
                          {v.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </main>
        </div>
      </div>
    </div>
  )
}
