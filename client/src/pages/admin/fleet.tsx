"use client"

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { 
  Car, 
  UserCheck, 
  Shield, 
  CreditCard, 
  BarChart3, 
  Plus, 
  FileText, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Settings
} from "lucide-react";

export default function FleetAdmin() {
  const [activeTab, setActiveTab] = useState("vehicles");

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Fleet & Verification</h1>
            <p className="text-gray-500 font-medium">Manage vehicles and verify driver credentials.</p>
          </div>
          <div className="flex gap-3">
            <Button variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
              <FileText className="w-4 h-4 mr-2" /> Reports
            </Button>
            <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
              <Plus className="w-4 h-4 mr-2" /> Add Vehicle
            </Button>
          </div>
        </div>

        <Tabs defaultValue="vehicles" className="space-y-8">
          <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
            <TabsTrigger value="vehicles" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Vehicles</TabsTrigger>
            <TabsTrigger value="verifications" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Verifications</TabsTrigger>
            <TabsTrigger value="maintenance" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Maintenance</TabsTrigger>
          </TabsList>

          <TabsContent value="vehicles">
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { id: "V-101", plate: "KCJ 123A", type: "Safari Cruiser", status: "Active", driver: "Mike O." },
                { id: "V-102", plate: "KDL 456B", type: "Luxury SUV", status: "Maintenance", driver: "None" },
                { id: "V-103", plate: "KDM 789C", type: "Travel Van", status: "Active", driver: "Sarah W." }
              ].map((v, i) => (
                <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
                  <CardContent className="p-6">
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 rounded-2xl bg-gray-50 flex items-center justify-center">
                        <Car className="w-6 h-6 text-gray-400" />
                      </div>
                      <Badge className={v.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}>
                        {v.status}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-black text-gray-900">{v.plate}</h3>
                    <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-6">{v.type}</p>
                    <div className="space-y-3 pt-6 border-t border-gray-50">
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-gray-400 uppercase tracking-widest">Driver</span>
                        <span className="text-gray-900">{v.driver}</span>
                      </div>
                      <div className="flex justify-between text-xs font-bold">
                        <span className="text-gray-400 uppercase tracking-widest">Vehicle ID</span>
                        <span className="text-gray-900">{v.id}</span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="verifications">
            <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
              <CardContent className="p-0">
                <table className="w-full text-left">
                  <thead>
                    <tr className="bg-gray-50/50">
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Applicant</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Documents</th>
                      <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                      <th className="px-8 py-4"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {[
                      { name: "John Doe", role: "Driver", docs: "4/4 Uploaded", status: "Pending" },
                      { name: "Jane Smith", role: "Safari Host", docs: "3/4 Uploaded", status: "In Review" }
                    ].map((app, i) => (
                      <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                        <td className="px-8 py-6 font-black text-gray-900">{app.name}</td>
                        <td className="px-8 py-6 font-bold text-gray-500 text-sm">{app.role}</td>
                        <td className="px-8 py-6 font-bold text-gray-500 text-sm">{app.docs}</td>
                        <td className="px-8 py-6">
                          <Badge className="bg-orange-50 text-orange-600 border-none uppercase text-[10px] font-black tracking-widest">
                            {app.status}
                          </Badge>
                        </td>
                        <td className="px-8 py-6 text-right">
                          <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">
                            Review <Eye className="w-3 h-3 ml-2" />
                          </Button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
