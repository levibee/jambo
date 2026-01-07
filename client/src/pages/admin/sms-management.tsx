"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  MessageSquare, 
  Send, 
  Users, 
  Settings, 
  History, 
  ShieldAlert, 
  Filter,
  BarChart3,
  Smartphone,
  CheckCircle2,
  Clock
} from "lucide-react";

export default function SMSManagement() {
  const [activeTab, setActiveTab] = useState("safari");

  const smsStats = {
    safari: { sent: 1245, failed: 12, scheduled: 85 },
    experiences: { sent: 890, failed: 5, scheduled: 42 },
    transfers: { sent: 2340, failed: 18, scheduled: 124 }
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900 capitalize">{activeTab} SMS System</h1>
            <p className="text-gray-500 font-medium">Dedicated automated notification system for {activeTab} bookings.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
              <History className="w-4 h-4 mr-2" /> Logs
            </Button>
            <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
              <Send className="w-4 h-4 mr-2" /> Broadcast SMS
            </Button>
          </div>
        </div>

        <Tabs defaultValue="safari" className="space-y-8" onValueChange={(v) => setActiveTab(v)}>
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="safari" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Safari SMS</TabsTrigger>
            <TabsTrigger value="experiences" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Experiences SMS</TabsTrigger>
            <TabsTrigger value="transfers" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Transfers SMS</TabsTrigger>
          </TabsList>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
            {[
              { label: "SMS Sent", value: smsStats[activeTab as keyof typeof smsStats].sent, icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
              { label: "Failed", value: smsStats[activeTab as keyof typeof smsStats].failed, icon: ShieldAlert, color: "text-red-600", bg: "bg-red-50" },
              { label: "Scheduled", value: smsStats[activeTab as keyof typeof smsStats].scheduled, icon: Clock, color: "text-blue-600", bg: "bg-blue-50" }
            ].map((stat, i) => (
              <Card key={i} className="border-none shadow-sm rounded-3xl bg-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-2xl ${stat.bg} flex items-center justify-center`}>
                      <stat.icon className={`w-6 h-6 ${stat.color}`} />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{stat.label}</p>
                      <p className="text-2xl font-black text-gray-900">{stat.value.toLocaleString()}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <TabsContent value={activeTab}>
            <div className="grid lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
                  <CardHeader className="p-8 border-b border-gray-50 flex flex-row items-center justify-between">
                    <CardTitle className="text-xl font-black">Automation Templates</CardTitle>
                    <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs uppercase tracking-widest text-orange-600">Add New</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-50">
                      {[
                        { name: "Booking Confirmation", event: "On New Booking", status: "Active" },
                        { name: "Reminder (24h Before)", event: "Time-based", status: "Active" },
                        { name: "Completion Feedback", event: "On Trip End", status: "Inactive" }
                      ].map((tpl, i) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                          <div>
                            <p className="font-black text-gray-900">{tpl.name}</p>
                            <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">Trigger: {tpl.event}</p>
                          </div>
                          <div className="flex items-center gap-4">
                            <Badge className={`${tpl.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-gray-100 text-gray-400'} border-none font-black text-[10px] tracking-widest uppercase`}>
                              {tpl.status}
                            </Badge>
                            <Button variant="ghost" size="icon" className="rounded-xl"><Settings className="w-4 h-4" /></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              <aside className="space-y-8">
                <Card className="border-none shadow-sm rounded-[2.5rem] bg-gray-900 text-white p-8">
                  <h3 className="text-xl font-black mb-4 flex items-center gap-2"><Smartphone className="w-5 h-5 text-[#ff7e29]" /> SMS Gateway</h3>
                  <div className="space-y-4 mb-8">
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400 font-bold uppercase tracking-widest">Status</span>
                      <span className="text-green-400 font-black">ONLINE</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400 font-bold uppercase tracking-widest">Provider</span>
                      <span className="text-white font-black">Twilio / M-Pesa</span>
                    </div>
                    <div className="flex justify-between text-xs">
                      <span className="text-gray-400 font-bold uppercase tracking-widest">Balance</span>
                      <span className="text-white font-black">KES 12,450.00</span>
                    </div>
                  </div>
                  <Button className="w-full h-12 rounded-xl bg-white text-gray-900 font-black hover:bg-orange-50 border-none">Top Up Balance</Button>
                </Card>
              </aside>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
