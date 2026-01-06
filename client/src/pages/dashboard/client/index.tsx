"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  MapPin, 
  Clock, 
  Calendar, 
  History, 
  Star, 
  Video, 
  ChevronRight,
  ShieldCheck,
  CreditCard,
  MessageSquare
} from "lucide-react";

export default function ClientDashboard() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Welcome back, Traveler</h1>
            <p className="text-gray-500 font-medium">Manage your bookings, itineraries, and rewards.</p>
          </div>
          <div className="bg-white px-6 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className="text-right">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Loyalty Points</p>
              <p className="text-xl font-black text-orange-600 leading-none">2,450</p>
            </div>
            <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
              <Star className="w-5 h-5 text-orange-600 fill-orange-600" />
            </div>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
              <CardHeader className="p-8 border-b border-gray-50">
                <CardTitle className="text-xl font-black">Upcoming Adventures</CardTitle>
              </CardHeader>
              <CardContent className="p-0">
                <div className="divide-y divide-gray-50">
                  {[
                    { title: "Maasai Mara Migration Safari", date: "Jan 12, 2026", type: "Safari", status: "Confirmed" },
                    { title: "Nairobi Airport Transfer", date: "Jan 12, 2026", type: "Transfer", status: "Pending" }
                  ].map((booking, i) => (
                    <div key={i} className="p-8 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center text-gray-400">
                          {booking.type === 'Safari' ? <MapPin className="w-6 h-6" /> : <Clock className="w-6 h-6" />}
                        </div>
                        <div>
                          <p className="font-black text-gray-900">{booking.title}</p>
                          <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{booking.date} • {booking.type}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        <Badge className={`${booking.status === 'Confirmed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                          {booking.status}
                        </Badge>
                        <Button variant="ghost" size="icon" className="rounded-xl"><ChevronRight className="w-5 h-5" /></Button>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <div className="grid md:grid-cols-2 gap-6">
              <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
                <h3 className="text-lg font-black mb-6 flex items-center gap-2"><Video className="w-5 h-5 text-blue-600" /> Virtual Pass</h3>
                <p className="text-sm font-bold text-gray-500 mb-6">Enjoy unlimited 4K access to all live safaris and historical tours.</p>
                <Button className="w-full h-12 rounded-xl bg-gray-900 text-white font-black hover:bg-gray-800">Watch Now</Button>
              </Card>
              <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
                <h3 className="text-lg font-black mb-6 flex items-center gap-2"><History className="text-purple-600" /> Recent Activity</h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-bold">Earned Points</span>
                    <span className="text-green-600 font-black">+150 pts</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gray-500 font-bold">Review Left</span>
                    <span className="text-blue-600 font-black">5 Stars</span>
                  </div>
                </div>
              </Card>
            </div>
          </div>

          {/* Sidebar */}
          <div className="space-y-8">
            <Card className="border-none shadow-sm rounded-[2.5rem] bg-orange-600 text-white p-8">
              <h3 className="text-xl font-black mb-4 leading-tight">Upgrade to <br/>Premium Member</h3>
              <p className="text-orange-100 font-bold text-sm mb-8 leading-relaxed">Unlock free airport transfers, private virtual tours, and 2x loyalty points.</p>
              <Button className="w-full h-14 rounded-2xl bg-white text-orange-600 font-black hover:bg-orange-50 border-none shadow-xl">Upgrade Now $29</Button>
            </Card>

            <Card className="border-none shadow-sm rounded-[2.5rem] bg-white p-8">
              <h3 className="text-lg font-black mb-6">Quick Actions</h3>
              <div className="space-y-3">
                {[
                  { label: "Contact Support", icon: MessageSquare },
                  { label: "Payment Methods", icon: CreditCard },
                  { label: "Security Settings", icon: ShieldCheck }
                ].map((action, i) => (
                  <Button key={i} variant="outline" className="w-full h-12 justify-start rounded-xl border-gray-100 font-bold text-gray-600 hover:bg-gray-50">
                    <action.icon className="w-4 h-4 mr-3 text-gray-400" /> {action.label}
                  </Button>
                ))}
              </div>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
