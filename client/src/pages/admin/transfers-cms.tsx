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
  Filter
} from "lucide-react";

export default function TransfersCMS() {
  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Transfers Management</h1>
            <p className="text-gray-500 font-medium">Control fleet assignments and monitor live trips.</p>
          </div>
          <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
            <Plus className="w-4 h-4 mr-2" /> New Transfer
          </Button>
        </div>

        <Tabs defaultValue="live" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="live" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Live Trips</TabsTrigger>
            <TabsTrigger value="scheduled" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Scheduled</TabsTrigger>
            <TabsTrigger value="pricing" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Fare Config</TabsTrigger>
          </TabsList>

          <TabsContent value="live">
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
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
