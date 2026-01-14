"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { AdminPageHeader } from "@/components/admin/AdminPageHeader";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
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
  Settings,
  MapPin,
  Clock,
  DollarSign,
  Wrench,
  Calendar,
  User,
  Upload,
  ChevronRight,
  TrendingUp,
  Users,
  Fuel,
  AlertTriangle,
  LayoutGrid,
  List,
  Search,
  Filter,
  MoreVertical,
  Loader2,
  Trash2
} from "lucide-react";

interface Vehicle {
  id: string;
  plate: string;
  type: string;
  capacity: number;
  status: string;
  driver: string;
  city: string;
  ownership: string;
  earnings: number;
  lastTrip: string;
  insurance: string;
  insuranceExpiry: string;
  inspection: string;
  mileage: number;
}

const initialVehicles: Vehicle[] = [
  { 
    id: "V-101", 
    plate: "KCJ 123A", 
    type: "Safari Cruiser", 
    capacity: 6,
    status: "Active", 
    driver: "Mike Ochieng",
    city: "Nairobi",
    ownership: "Company",
    earnings: 45200,
    lastTrip: "2 hours ago",
    insurance: "Valid",
    insuranceExpiry: "2026-06-15",
    inspection: "Valid",
    mileage: 128500
  },
  { 
    id: "V-102", 
    plate: "KDL 456B", 
    type: "Luxury SUV", 
    capacity: 5,
    status: "Maintenance", 
    driver: "Unassigned",
    city: "Nairobi",
    ownership: "Partner",
    earnings: 32100,
    lastTrip: "1 day ago",
    insurance: "Valid",
    insuranceExpiry: "2026-08-22",
    inspection: "Pending",
    mileage: 89200
  },
  { 
    id: "V-103", 
    plate: "KDM 789C", 
    type: "Travel Van", 
    capacity: 7,
    status: "Active", 
    driver: "Sarah Wanjiku",
    city: "Mombasa",
    ownership: "Individual",
    earnings: 28900,
    lastTrip: "30 minutes ago",
    insurance: "Expiring Soon",
    insuranceExpiry: "2026-02-01",
    inspection: "Valid",
    mileage: 156300
  },
  { 
    id: "V-104", 
    plate: "KBZ 321D", 
    type: "Sedan", 
    capacity: 3,
    status: "Active", 
    driver: "David Mwangi",
    city: "Nairobi",
    ownership: "Company",
    earnings: 18500,
    lastTrip: "4 hours ago",
    insurance: "Valid",
    insuranceExpiry: "2026-12-10",
    inspection: "Valid",
    mileage: 45600
  }
];

const maintenanceLogs = [
  { vehicle: "KCJ 123A", type: "Oil Change", date: "Jan 10, 2026", cost: 4500, status: "Completed" },
  { vehicle: "KDL 456B", type: "Brake Repair", date: "Jan 12, 2026", cost: 15000, status: "In Progress" },
  { vehicle: "KDM 789C", type: "Tire Replacement", date: "Jan 05, 2026", cost: 28000, status: "Completed" },
  { vehicle: "KBZ 321D", type: "Full Service", date: "Dec 28, 2025", cost: 12000, status: "Completed" }
];

const stats = [
  { label: "Total Vehicles", value: "24", icon: Car, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Active Now", value: "18", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
  { label: "In Maintenance", value: "3", icon: Wrench, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "Monthly Revenue", value: "KES 1.2M", icon: TrendingUp, color: "text-purple-600", bg: "bg-purple-50" }
];

export default function FleetAdmin() {
  const [viewMode, setViewMode] = useState<"grid" | "table">("grid");
  const [searchQuery, setSearchQuery] = useState("");
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const [vehicles, setVehicles] = useState<Vehicle[]>(initialVehicles);
  const { toast } = useToast();
  
  const handleReports = () => {
    toast({
      title: "Generating Reports",
      description: "Fleet reports are being generated...",
    });
  };

  const [newVehicle, setNewVehicle] = useState({
    plate: "",
    type: "",
    capacity: 0,
    city: "Nairobi",
    ownership: "Company"
  });

  const handleAddVehicle = () => {
    if (!newVehicle.plate || !newVehicle.type) return;
    
    const vehicle: Vehicle = {
      id: `V-${100 + vehicles.length + 1}`,
      plate: newVehicle.plate.toUpperCase(),
      type: newVehicle.type,
      capacity: newVehicle.capacity || 4,
      status: "Active",
      driver: "Unassigned",
      city: newVehicle.city,
      ownership: newVehicle.ownership,
      earnings: 0,
      lastTrip: "Never",
      insurance: "Valid",
      insuranceExpiry: "2027-01-01",
      inspection: "Pending",
      mileage: 0
    };
    
    setVehicles([...vehicles, vehicle]);
    setNewVehicle({ plate: "", type: "", capacity: 0, city: "Nairobi", ownership: "Company" });
    setShowAddVehicle(false);
  };

  const filteredVehicles = vehicles.filter(v => 
    v.plate.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.type.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.driver.toLowerCase().includes(searchQuery.toLowerCase()) ||
    v.city.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <AdminPageHeader 
          title="Fleet Management" 
          subtitle="Manage vehicles, assignments, and maintenance."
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
                  <LayoutGrid className="w-4 h-4 mr-2" /> Grid
                </Button>
              </div>
              <Button onClick={handleReports} variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
                <FileText className="w-4 h-4 mr-2" /> Reports
              </Button>
              <Dialog open={showAddVehicle} onOpenChange={setShowAddVehicle}>
              <DialogTrigger asChild>
                <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
                  <Plus className="w-4 h-4 mr-2" /> Add Vehicle
                </Button>
              </DialogTrigger>
              <DialogContent className="max-w-2xl rounded-3xl">
                <DialogHeader>
                  <DialogTitle className="text-2xl font-black">Add New Vehicle</DialogTitle>
                </DialogHeader>
                <div className="grid gap-6 py-6">
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Plate Number</Label>
                      <Input 
                        placeholder="e.g., KCJ 123A" 
                        className="h-12 rounded-xl" 
                        value={newVehicle.plate}
                        onChange={(e) => setNewVehicle({...newVehicle, plate: e.target.value})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Vehicle Type</Label>
                      <select 
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 font-bold"
                        value={newVehicle.type}
                        onChange={(e) => setNewVehicle({...newVehicle, type: e.target.value})}
                      >
                        <option value="">Select Type</option>
                        <option value="Sedan">Sedan</option>
                        <option value="SUV">SUV</option>
                        <option value="Van">Van</option>
                        <option value="Safari Cruiser">Safari Cruiser</option>
                      </select>
                    </div>
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Capacity</Label>
                      <Input 
                        type="number" 
                        placeholder="Passengers" 
                        className="h-12 rounded-xl" 
                        value={newVehicle.capacity || ""}
                        onChange={(e) => setNewVehicle({...newVehicle, capacity: parseInt(e.target.value) || 0})}
                      />
                    </div>
                    <div className="space-y-2">
                      <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">City/Region</Label>
                      <select 
                        className="w-full h-12 rounded-xl border border-gray-200 px-4 font-bold"
                        value={newVehicle.city}
                        onChange={(e) => setNewVehicle({...newVehicle, city: e.target.value})}
                      >
                        <option value="Nairobi">Nairobi</option>
                        <option value="Mombasa">Mombasa</option>
                        <option value="Kisumu">Kisumu</option>
                        <option value="Nakuru">Nakuru</option>
                      </select>
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Ownership</Label>
                    <div className="flex gap-4">
                      {["Company", "Partner", "Individual"].map((type) => (
                        <label key={type} className="flex items-center gap-2 cursor-pointer">
                          <input 
                            type="radio" 
                            name="ownership" 
                            className="accent-orange-500" 
                            checked={newVehicle.ownership === type}
                            onChange={() => setNewVehicle({...newVehicle, ownership: type})}
                          />
                          <span className="font-bold text-gray-700">{type}</span>
                        </label>
                      ))}
                    </div>
                  </div>
                  <div className="space-y-4 pt-4 border-t">
                    <p className="text-xs font-black text-gray-400 uppercase tracking-widest">Vehicle Documents</p>
                    <div className="grid md:grid-cols-3 gap-4">
                      {["Insurance", "Logbook", "Inspection Certificate"].map((doc) => (
                        <div key={doc} className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center hover:border-orange-300 transition-colors cursor-pointer">
                          <Upload className="w-6 h-6 text-gray-300 mx-auto mb-2" />
                          <p className="text-xs font-bold text-gray-500">{doc}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                  <Button 
                    className="w-full h-14 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-lg"
                    onClick={handleAddVehicle}
                    disabled={!newVehicle.plate || !newVehicle.type}
                  >
                    Add Vehicle
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
            </div>
          }
        />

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

        <Tabs defaultValue="vehicles" className="space-y-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
            <TabsList className="bg-white p-1 rounded-2xl border border-gray-100 w-fit">
              <TabsTrigger value="vehicles" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Vehicles</TabsTrigger>
              <TabsTrigger value="maintenance" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Maintenance</TabsTrigger>
              <TabsTrigger value="pricing" className="rounded-xl px-6 font-black text-xs uppercase tracking-widest data-[state=active]:bg-orange-50 data-[state=active]:text-orange-600">Fare Config</TabsTrigger>
            </TabsList>
            
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                <Input 
                  placeholder="Search vehicles..." 
                  className="pl-10 h-10 rounded-xl w-64 font-bold"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Button variant="outline" className="rounded-xl font-bold">
                <Filter className="w-4 h-4 mr-2" /> Filter
              </Button>
            </div>
          </div>

          <TabsContent value="vehicles">
            {viewMode === "grid" ? (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredVehicles.map((v, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden hover:shadow-md transition-all group">
                      <CardContent className="p-0">
                        <div className="aspect-[16/9] bg-gray-100 relative flex items-center justify-center">
                          <Car className="w-16 h-16 text-gray-300" />
                          <div className="absolute top-4 right-4">
                            <Badge className={`${v.status === 'Active' ? 'bg-green-50 text-green-600' : v.status === 'Maintenance' ? 'bg-orange-50 text-orange-600' : 'bg-red-50 text-red-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                              {v.status}
                            </Badge>
                          </div>
                          <div className="absolute top-4 left-4">
                            <Badge className="bg-white/90 text-gray-600 border-none font-black text-[10px] tracking-widest uppercase">
                              {v.ownership}
                            </Badge>
                          </div>
                        </div>
                        <div className="p-6">
                          <div className="flex justify-between items-start mb-4">
                            <div>
                              <h3 className="text-xl font-black text-gray-900">{v.plate}</h3>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest">{v.type} • {v.capacity} seats</p>
                            </div>
                            <Button variant="ghost" size="icon" className="rounded-xl">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </div>
                          
                          <div className="grid grid-cols-2 gap-3 mb-6">
                            <div className="p-3 bg-green-50/50 rounded-xl border border-green-100">
                              <p className="text-[9px] font-black text-green-600 uppercase tracking-widest mb-1">Earnings</p>
                              <p className="text-sm font-black text-green-900">KES {v.earnings.toLocaleString()}</p>
                            </div>
                            <div className="p-3 bg-blue-50/50 rounded-xl border border-blue-100">
                              <p className="text-[9px] font-black text-blue-600 uppercase tracking-widest mb-1">Last Trip</p>
                              <p className="text-sm font-black text-blue-900">{v.lastTrip}</p>
                            </div>
                          </div>

                          <div className="space-y-3 pt-4 border-t border-gray-50">
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400 font-bold uppercase tracking-widest">Driver</span>
                              <span className="font-black text-gray-900">{v.driver}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400 font-bold uppercase tracking-widest">City</span>
                              <span className="font-black text-gray-900">{v.city}</span>
                            </div>
                            <div className="flex justify-between text-xs">
                              <span className="text-gray-400 font-bold uppercase tracking-widest">Insurance</span>
                              <Badge className={`${v.insurance === 'Valid' ? 'bg-green-50 text-green-600' : v.insurance === 'Expiring Soon' ? 'bg-yellow-50 text-yellow-600' : 'bg-red-50 text-red-600'} border-none font-black text-[9px] tracking-widest uppercase`}>
                                {v.insurance}
                              </Badge>
                            </div>
                          </div>

                          <div className="flex gap-2 mt-6">
                            <Button variant="outline" className="flex-1 rounded-xl font-bold h-10">
                              <User className="w-4 h-4 mr-2" /> Assign
                            </Button>
                            <Button className="flex-1 rounded-xl font-bold h-10 bg-gray-900 hover:bg-gray-800 text-white">
                              <Eye className="w-4 h-4 mr-2" /> Details
                            </Button>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                ))}
              </div>
            ) : (
              <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
                <CardContent className="p-0">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left">
                      <thead>
                        <tr className="bg-gray-50/50">
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Vehicle</th>
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Driver</th>
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">City</th>
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Earnings</th>
                          <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                          <th className="px-6 py-4"></th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-gray-50">
                        {filteredVehicles.map((v, i) => (
                          <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                            <td className="px-6 py-4">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center">
                                  <Car className="w-5 h-5 text-gray-400" />
                                </div>
                                <div>
                                  <p className="font-black text-gray-900">{v.plate}</p>
                                  <p className="text-[10px] text-gray-400 font-bold">{v.id}</p>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-4 font-bold text-gray-500">{v.type}</td>
                            <td className="px-6 py-4 font-bold text-gray-900">{v.driver}</td>
                            <td className="px-6 py-4 font-bold text-gray-500">{v.city}</td>
                            <td className="px-6 py-4 font-black text-green-600">KES {v.earnings.toLocaleString()}</td>
                            <td className="px-6 py-4">
                              <Badge className={`${v.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                                {v.status}
                              </Badge>
                            </td>
                            <td className="px-6 py-4 text-right">
                              <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest">
                                Manage <ChevronRight className="w-3 h-3 ml-1" />
                              </Button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </CardContent>
              </Card>
            )}
          </TabsContent>

          <TabsContent value="maintenance">
            <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
              <CardHeader className="p-8 border-b border-gray-50 flex flex-row items-center justify-between">
                <CardTitle className="text-xl font-black">Maintenance Log</CardTitle>
                <Button className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold">
                  <Plus className="w-4 h-4 mr-2" /> Log Maintenance
                </Button>
              </CardHeader>
              <CardContent className="p-0">
                <div className="overflow-x-auto">
                  <table className="w-full text-left">
                    <thead>
                      <tr className="bg-gray-50/50">
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Vehicle</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Type</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Date</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Cost</th>
                        <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-50">
                      {maintenanceLogs.map((log, i) => (
                        <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                          <td className="px-8 py-6 font-black text-gray-900">{log.vehicle}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{log.type}</td>
                          <td className="px-8 py-6 font-bold text-gray-500">{log.date}</td>
                          <td className="px-8 py-6 font-black text-gray-900">KES {log.cost.toLocaleString()}</td>
                          <td className="px-8 py-6">
                            <Badge className={`${log.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'} border-none font-black text-[10px] tracking-widest uppercase`}>
                              {log.status}
                            </Badge>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="pricing">
            <div className="grid md:grid-cols-2 gap-8">
              <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
                <CardHeader className="p-8 border-b border-gray-50">
                  <CardTitle className="text-xl font-black">Fare Calculator Settings</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Base Fare (KES)</Label>
                    <Input type="number" defaultValue="500" className="h-14 rounded-xl text-xl font-black" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Price Per KM (KES)</Label>
                    <Input type="number" defaultValue="80" className="h-14 rounded-xl text-xl font-black" />
                  </div>
                  <div className="space-y-2">
                    <Label className="text-xs font-black text-gray-400 uppercase tracking-widest">Minimum Fare (KES)</Label>
                    <Input type="number" defaultValue="800" className="h-14 rounded-xl text-xl font-black" />
                  </div>
                  <Button className="w-full h-14 rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black text-lg">
                    Update Pricing
                  </Button>
                </CardContent>
              </Card>

              <Card className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
                <CardHeader className="p-8 border-b border-gray-50">
                  <CardTitle className="text-xl font-black">Vehicle Surcharges</CardTitle>
                </CardHeader>
                <CardContent className="p-8 space-y-4">
                  {[
                    { type: "Sedan", surcharge: "0%" },
                    { type: "SUV", surcharge: "+30%" },
                    { type: "Van", surcharge: "+60%" },
                    { type: "Safari Cruiser", surcharge: "+100%" }
                  ].map((item, i) => (
                    <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                      <div className="flex items-center gap-3">
                        <Car className="w-5 h-5 text-gray-400" />
                        <span className="font-bold text-gray-900">{item.type}</span>
                      </div>
                      <Badge className="bg-orange-100 text-orange-600 border-none font-black">
                        {item.surcharge}
                      </Badge>
                    </div>
                  ))}
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
