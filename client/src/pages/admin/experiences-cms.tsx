"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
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
  Star
} from "lucide-react";

export default function ExperiencesCMS() {
  const [activeTab, setActiveTab] = useState("all");

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Experience CMS</h1>
            <p className="text-gray-500 font-medium">Manage physical and virtual experiences across Kenya.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
              <Layout className="w-4 h-4 mr-2" /> Templates
            </Button>
            <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
              <Plus className="w-4 h-4 mr-2" /> New Experience
            </Button>
          </div>
        </div>

        <Tabs defaultValue="all" className="space-y-8" onValueChange={setActiveTab}>
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="all" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">All</TabsTrigger>
            <TabsTrigger value="physical" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Physical</TabsTrigger>
            <TabsTrigger value="virtual" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Virtual</TabsTrigger>
            <TabsTrigger value="hosts" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Hosts</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="space-y-6">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { title: "Nairobi Street Food Tour", type: "Physical", category: "Food & Culture", host: "Chef Maria", status: "Active" },
                { title: "Maasai Mara Live Safari", type: "Virtual", category: "Nature", host: "Guide Peter", status: "Live Now" },
                { title: "Karen Blixen Museum", type: "Physical", category: "History", host: "Elena V.", status: "Active" }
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
                    {exp.type === 'Virtual' && (
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <div className="w-12 h-12 rounded-full bg-black/50 backdrop-blur-md flex items-center justify-center">
                          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    )}
                  </div>
                  <CardContent className="p-6">
                    <div className="flex flex-col gap-1 mb-4">
                      <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">{exp.category}</p>
                      <h3 className="text-xl font-black text-gray-900 leading-tight">{exp.title}</h3>
                    </div>

                    <div className="bg-orange-50/50 p-4 rounded-2xl border border-orange-100 mb-6">
                      <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest mb-1">Experience SMS</p>
                      <p className="text-[11px] font-bold text-orange-900 leading-tight">
                        "Habari! Your experience {exp.title} is starting at {'{time}'}. Meet your host {exp.host} at {'{location}'}."
                      </p>
                    </div>

                    <div className="flex items-center justify-between pt-6 border-t border-gray-50">
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded-full bg-gray-100 flex items-center justify-center text-[10px] font-black text-gray-400">{exp.host[0]}</div>
                        <span className="text-xs font-bold text-gray-600">{exp.host}</span>
                      </div>
                      <Button variant="ghost" className="rounded-xl font-black text-xs uppercase tracking-widest group-hover:text-orange-600 transition-colors">
                        Manage <ChevronRight className="w-3 h-3 ml-1" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
