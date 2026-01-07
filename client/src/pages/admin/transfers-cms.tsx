"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Car, 
  MapPin, 
  Clock, 
  Users, 
  Plus, 
  TrendingUp, 
  History,
  Settings,
  ChevronRight,
  Search,
  Filter,
  LayoutGrid,
  List,
  Eye,
  DollarSign
} from "lucide-react";

export default function TransfersCMS() {
  const [viewMode, setViewMode] = useState<"table" | "grid">("table");

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Transfers Management</h1>
            <p className="text-gray-500 font-medium">Control fleet assignments and monitor live trips.</p>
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
            <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
              <Plus className="w-4 h-4 mr-2" /> New Transfer
            </Button>
          </div>
        </div>

        <Tabs defaultValue="live" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="live" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Live Trips</TabsTrigger>
            <TabsTrigger value="scheduled" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Scheduled</TabsTrigger>
            <TabsTrigger value="pricing" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Fare Config</TabsTrigger>
          </TabsList>

          <TabsContent value="live">
            {viewMode === "table" ? (
              <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-gray-50/50">
                          <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Route</th>
                          <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Driver</th>
                          <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Vehicle</th>
                          <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                          <th className="px-8 py-4"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {[
                          { route: "JKIA → Westlands", driver: "Mike K.", vehicle: "KCJ 123A", status: "In Transit", sms: "Driver Mike K. has started your transfer from JKIA to Westlands." },
                          { route: "Karen → Airport", driver: "David M.", vehicle: "KDL 456B", status: "Starting", sms: "Your transfer to JKIA is starting. Driver David M. is in a KDL 456B." }
                        ].map((trip, i) => (
                          <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-8 py-6">
                              <div className="flex flex-col gap-1">
                                <span className="font-black text-gray-900">{trip.route}</span>
                                <div className="bg-green-50/50 p-2 rounded-lg border border-green-100 mt-2">
                                  <p className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-1 leading-none">Status SMS</p>
                                  <p className="text-[10px] font-bold text-green-900 leading-tight italic">"{trip.sms}"</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-8 py-6 font-bold text-gray-500">{trip.driver}</td>
                            <td className="px-8 py-6 font-bold text-gray-500">{trip.vehicle}</td>
                            <td className="px-8 py-6">
                              <Badge className="bg-green-50 text-green-600 border-none uppercase text-[10px] font-black tracking-widest animate-pulse">
                                {trip.status}
                              </Badge>
                            </td>
                            <td className="px-8 py-6 text-right">
                              <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">Track Trip</Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[
                  { id: 1, client: "John Doe", driver: "Mike K.", vehicle: "KCJ 123A", status: "In Transit", cash: 1500, elapsed: "25m", route: "JKIA → Westlands" },
                  { id: 2, client: "Jane Smith", driver: "David M.", vehicle: "KDL 456B", status: "Starting", cash: 0, elapsed: "05m", route: "Karen → Airport" },
                  { id: 3, client: "Robert Brown", driver: "Sam T.", vehicle: "KDM 789C", status: "Delayed", cash: 200, elapsed: "45m", route: "JKIA → Kilimani" }
                ].map((item) => (
                  <Card key={item.id} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden hover:shadow-md transition-all">
                    <CardHeader className="p-6 pb-0 border-none">
                      <div className="flex justify-between items-start">
                        <div>
                          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-1">Live Tracking</p>
                          <h3 className="text-lg font-black text-gray-900">{item.client}</h3>
                        </div>
                        <Badge className={`${item.status === 'In Transit' ? 'bg-green-50 text-green-600' : item.status === 'Delayed' ? 'bg-red-50 text-red-600' : 'bg-orange-50 text-orange-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                          {item.status}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent className="p-6 space-y-4">
                      <div className="p-4 bg-gray-50 rounded-2xl space-y-3">
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400 font-bold uppercase tracking-widest">Driver</span>
                          <span className="text-gray-900 font-black">{item.driver}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400 font-bold uppercase tracking-widest">Vehicle</span>
                          <span className="text-gray-900 font-black">{item.vehicle}</span>
                        </div>
                        <div className="flex justify-between text-xs">
                          <span className="text-gray-400 font-bold uppercase tracking-widest">Route</span>
                          <span className="text-gray-900 font-black truncate max-w-[150px]">{item.route}</span>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-3">
                        <div className="p-3 bg-orange-50/50 rounded-xl border border-orange-100">
                          <p className="text-[9px] font-black text-orange-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                            <DollarSign className="w-3 h-3" /> Cash Issued
                          </p>
                          <p className="text-sm font-black text-orange-900">KES {item.cash.toLocaleString()}</p>
                        </div>
                        <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                          <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1 flex items-center gap-1">
                            <Clock className="w-3 h-3" /> Elapsed
                          </p>
                          <p className="text-sm font-black text-blue-900">{item.elapsed}</p>
                        </div>
                      </div>

                      <Button className="w-full h-10 rounded-xl bg-gray-900 text-white font-bold hover:bg-gray-800 transition-colors">
                        <Eye className="w-4 h-4 mr-2" /> Open Drill-Down
                      </Button>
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
