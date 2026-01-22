"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Play, 
  Plus, 
  Layout, 
  Calendar, 
  MapPin, 
  Users, 
  Clock, 
  Image as ImageIcon, 
  ChevronRight, 
  Settings, 
  ShieldCheck, 
  Star,
  LayoutGrid,
  List,
  Eye,
  DollarSign,
  MessageSquare
} from "lucide-react";

export default function ExperiencesCMS() {
  const [activeTab, setActiveTab] = useState("all");
  const [viewMode, setViewMode] = useState<"table" | "grid">("grid");

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <AdminPageHeader 
          title="Experience CMS" 
          subtitle="Manage physical and virtual experiences across Kenya."
          actions={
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
                <Plus className="w-4 h-4 mr-2" /> New Experience
              </Button>
            </div>
          }
        />

        <Tabs defaultValue="all" className="space-y-8" onValueChange={setActiveTab}>
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="all" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">All</TabsTrigger>
            <TabsTrigger value="physical" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Physical</TabsTrigger>
            <TabsTrigger value="virtual" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Virtual</TabsTrigger>
            <TabsTrigger value="hosts" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Hosts</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            {viewMode === "table" ? (
              <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
                <CardContent className="p-0">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/50">
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Experience</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Host</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                        <th className="px-8 py-4"></th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {[
                        { title: "Maasai Village Cultural Tour", type: "Physical", host: "Host David", status: "Pending Verification" },
                        { title: "Nairobi Street Food Tour", type: "Physical", host: "Chef Maria", status: "Active" },
                        { title: "Maasai Mara Live Safari", type: "Virtual", host: "Guide Peter", status: "Live Now" },
                        { title: "Karen Blixen Museum", type: "Physical", host: "Elena V.", status: "Active" }
                      ].map((exp, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6 font-black text-gray-900">{exp.title}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{exp.type}</td>
                          <td className="px-8 py-6 font-bold text-gray-900">{exp.host}</td>
                          <td className="px-8 py-6">
                            <Badge className={`${
                              exp.status === 'Live Now' ? 'bg-red-50 text-red-600' : 
                              exp.status === 'Pending Verification' ? 'bg-yellow-50 text-yellow-600' : 
                              'bg-green-50 text-green-600'
                            } border-none font-black text-[10px] tracking-widest uppercase`}>
                              {exp.status}
                            </Badge>
                          </td>
                          <td className="px-8 py-6 text-right">
                            {exp.status === 'Pending Verification' ? (
                              <div className="flex gap-2 justify-end">
                                <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-green-600 uppercase tracking-widest">Approve</Button>
                                <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-red-600 uppercase tracking-widest">Reject</Button>
                              </div>
                            ) : (
                              <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">Manage</Button>
                            )}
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
                  { title: "Nairobi Street Food Tour", type: "Physical", category: "Food & Culture", host: "Chef Maria", status: "Active", viewers: "N/A", earnings: "$1,240" },
                  { title: "Maasai Mara Live Safari", type: "Virtual", category: "Nature", host: "Guide Peter", status: "Live Now", viewers: "452", earnings: "$3,150" },
                  { title: "Karen Blixen Museum", type: "Physical", category: "History", host: "Elena V.", status: "Active", viewers: "N/A", earnings: "$890" }
                ].map((exp, i) => (
                  <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden group hover:shadow-md transition-shadow">
                    <div className="aspect-video bg-gray-100 relative">
                      <div className="absolute top-4 left-4">
                        <Badge className={`${exp.type === 'Virtual' ? 'bg-blue-50 text-blue-600' : 'bg-orange-50 text-orange-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                          {exp.type}
                        </Badge>
                      </div>
                      <div className="absolute top-4 right-4">
                        <Badge className={`${exp.status === 'Live Now' ? 'bg-red-50 text-red-600 animate-pulse' : 'bg-green-50 text-green-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                          {exp.status}
                        </Badge>
                      </div>
                    </div>
                    <CardContent className="p-6">
                      <div className="flex flex-col gap-1 mb-4">
                        <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{exp.category}</p>
                        <h3 className="text-xl font-black text-gray-900 leading-tight">{exp.title}</h3>
                      </div>

                      <div className="grid grid-cols-2 gap-3 mb-6">
                        <div className="p-3 bg-purple-50/50 rounded-xl border border-purple-100">
                          <p className="text-[9px] font-black text-purple-600 uppercase tracking-widest mb-1">Viewers</p>
                          <p className="text-sm font-black text-purple-900">{exp.viewers}</p>
                        </div>
                        <div className="p-3 bg-green-50/50 rounded-xl border border-green-100">
                          <p className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-1">Earnings</p>
                          <p className="text-sm font-black text-green-900">{exp.earnings}</p>
                        </div>
                      </div>

                      <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 mb-6">
                        <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1 flex items-center gap-2">
                          <MessageSquare className="w-3 h-3" /> Experience SMS
                        </p>
                        <p className="text-[11px] font-bold text-orange-900 leading-tight">
                          "Habari! Your experience {exp.title} is starting at {'{time}'}. Meet your host {exp.host} at {'{location}'}."
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                        <div className="flex items-center gap-2">
                          <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400">{exp.host[0]}</div>
                          <span className="text-xs font-bold text-gray-600">{exp.host}</span>
                        </div>
                        <Button className="rounded-xl font-black text-xs uppercase tracking-widest bg-gray-900 text-white hover:bg-gray-800 h-10 px-4">
                          <Eye className="w-3 h-3 mr-2" /> Drill-Down
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
