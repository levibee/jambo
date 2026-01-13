"use client"

import { useState } from "react";
import { motion } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Plus, 
  Map, 
  Hotel, 
  Calendar, 
  Users as UsersIcon, 
  Settings, 
  BarChart3, 
  FileText, 
  Truck,
  Package,
  ChevronRight,
  Star,
  Clock,
  Layout,
  LayoutGrid,
  List,
  Eye,
  DollarSign,
  MessageSquare
} from "lucide-react";

export default function SafariCMS() {
  const [activeTab, setActiveTab] = useState("packages");
  const [viewMode, setViewMode] = useState<"table" | "grid">("grid");

  const stats = [
    { label: "Total Bookings", value: "1,284", icon: Package, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Active Tours", value: "42", icon: Map, color: "text-orange-600", bg: "bg-orange-50" },
    { label: "Revenue", value: "$428k", icon: BarChart3, color: "text-green-600", bg: "bg-green-50" },
    { label: "Pending Leads", value: "156", icon: UsersIcon, color: "text-purple-600", bg: "bg-purple-50" }
  ];

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Safari CMS Dashboard</h1>
            <p className="text-gray-500 font-medium">Advanced management for tours, bookings, and operations.</p>
          </div>
          <div className="flex gap-3">
            <div className="bg-white p-1 rounded-xl border border-gray-100 flex gap-1 mr-2">
              <Button 
                variant={viewMode === "table" ? "secondary" : "ghost"} 
                size="sm" 
                className="rounded-lg h-9 font-bold"
                onClick={() => setViewMode("table")}
              >
                <List className="w-4 h-4 mr-2" /> Table
              </Button>
              <Button 
                variant={viewMode === "grid" ? "secondary" : "ghost"} 
                size="sm" 
                className="rounded-lg h-9 font-bold"
                onClick={() => setViewMode("grid")}
              >
                <LayoutGrid className="w-4 h-4 mr-2" /> Live Grid
              </Button>
            </div>
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
              <Layout className="w-4 h-4 mr-2" /> Templates
            </Button>
            <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
              <Plus className="w-4 h-4 mr-2" /> New Package
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
              <CardContent className="p-6">
                <div className="flex items-center gap-4">
                  <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                    <stat.icon className={`w-6 h-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                    <p className="text-2xl font-black text-gray-900">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Tabs defaultValue="packages" className="space-y-8" onValueChange={setActiveTab}>
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="packages" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Packages</TabsTrigger>
            <TabsTrigger value="bookings" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Bookings</TabsTrigger>
            <TabsTrigger value="destinations" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Lodges</TabsTrigger>
            <TabsTrigger value="staff" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Staff</TabsTrigger>
          </TabsList>

          <TabsContent value="packages" className="space-y-6">
            {viewMode === "table" ? (
              <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
                <CardContent className="p-0">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/50">
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Package Name</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Duration</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Price</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { title: "Maasai Mara Migration", days: 5, price: "$1,250", status: "Active" },
                        { title: "Amboseli Elephant Trail", days: 3, price: "$850", status: "Active" },
                        { title: "Luxury Serengeti Trail", days: 10, price: "$4,500", status: "Draft" }
                      ].map((pkg, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6 font-black text-gray-900">{pkg.title}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{pkg.days} Days</td>
                          <td className="px-8 py-6 font-black text-orange-600">{pkg.price}</td>
                          <td className="px-8 py-6">
                            <Badge className={`${pkg.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'} border-none uppercase text-[10px] font-black tracking-widest`}>
                              {pkg.status}
                            </Badge>
                          </td>
                          <td className="px-8 py-6 text-right">
                            <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">Edit</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { title: "Maasai Mara Migration", days: 5, price: "$1,250", status: "Active", featured: true, bookings: 12, revenue: "$15,000" },
                  { title: "Amboseli Elephant Trail", days: 3, price: "$850", status: "Active", featured: false, bookings: 8, revenue: "$6,800" },
                  { title: "Luxury Serengeti Trail", days: 10, price: "$4,500", status: "Draft", featured: false, bookings: 0, revenue: "$0" }
                ].map((pkg, i) => (
                  <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden group hover:shadow-md transition-shadow">
                    <CardContent className="p-0">
                      <div className="aspect-video bg-gray-100 relative">
                        <div className="absolute top-4 right-4">
                          <Badge className={`${pkg.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-50 text-gray-500'} border-none font-black text-[10px] tracking-widest uppercase`}>
                            {pkg.status}
                          </Badge>
                        </div>
                      </div>
                      <div className="p-6">
                        <div className="flex items-center gap-2 mb-2">
                          {pkg.featured && <Star className="w-4 h-4 text-orange-500 fill-orange-500" />}
                          <h3 className="text-xl font-black text-gray-900">{pkg.title}</h3>
                        </div>
                        <div className="flex items-center gap-4 text-gray-400 font-bold text-xs mb-4 uppercase tracking-widest">
                          <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {pkg.days} Days</span>
                          <span className="flex items-center gap-1"><Map className="w-3 h-3" /> 2 Destinations</span>
                        </div>
                        
                        <div className="grid grid-cols-2 gap-3 mb-6">
                          <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                            <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">Bookings</p>
                            <p className="text-sm font-black text-blue-900">{pkg.bookings}</p>
                          </div>
                          <div className="p-3 bg-green-50/50 rounded-xl border border-green-100">
                            <p className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-1">Revenue</p>
                            <p className="text-sm font-black text-green-900">{pkg.revenue}</p>
                          </div>
                        </div>

                        <div className="bg-blue-50/50 p-4 rounded-2xl border border-blue-100 mb-6">
                          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                            <MessageSquare className="w-3 h-3" /> Booking SMS
                          </p>
                          <p className="text-[11px] font-bold text-blue-900 leading-tight">
                            "Jambo! {pkg.title} is confirmed for {'{date}'}. Your guide {'{guide}'} will meet you at {'{pickup}'}."
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                          <p className="text-2xl font-black text-orange-600">{pkg.price}</p>
                          <Button className="rounded-xl font-black text-xs uppercase tracking-widest bg-gray-900 text-white hover:bg-gray-800 h-10 px-4">
                            <Eye className="w-3 h-3 mr-2" /> Drill-Down
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="bookings">
            <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
              <CardHeader className="p-8 border-b border-gray-50">
                <CardTitle className="text-xl font-black">Recent Bookings</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/50">
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Client</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Package</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Host</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { client: "Sarah Jenkins", pkg: "Maasai Mara Migration", date: "Jan 12, 2026", status: "Confirmed", host: "Peter K." },
                        { client: "Mark Thompson", pkg: "Amboseli Elephant Trail", date: "Jan 15, 2026", status: "Pending", host: "TBD" },
                        { client: "Elena Vost", pkg: "Luxury Serengeti Trail", date: "Feb 02, 2026", status: "Completed", host: "David M." }
                      ].map((booking, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6 font-black text-gray-900">{booking.client}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{booking.pkg}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{booking.date}</td>
                          <td className="px-8 py-6">
                            <Badge className={`${booking.status === 'Confirmed' ? 'bg-green-50 text-green-600' : booking.status === 'Pending' ? 'bg-orange-50 text-orange-600' : 'bg-blue-50 text-blue-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                              {booking.status}
                            </Badge>
                          </td>
                          <td className="px-8 py-6 font-bold text-gray-900">{booking.host}</td>
                          <td className="px-8 py-6 text-right">
                            <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">View Details</Button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
