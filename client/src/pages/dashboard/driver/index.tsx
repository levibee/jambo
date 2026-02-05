"use client"

import { useState } from "react"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Switch } from "@/components/ui/switch"
import {
  Car,
  DollarSign,
  Clock,
  Star,
  TrendingUp,
  Share2,
  FileText,
  Bell,
  User,
  CheckCircle,
  Video,
  MessageSquare,
  Upload,
  Radio,
  PlayCircle,
  MapPin,
  Plus,
  Shield,
  CreditCard,
  BadgeCheck,
  Camera,
  AlertTriangle,
  Calendar,
  ChevronRight,
  Power,
  Zap,
  LogOut
} from "lucide-react"

export default function DriverDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [whatsappNumber, setWhatsappNumber] = useState("+254712345678")
  const [isEditingWhatsApp, setIsEditingWhatsApp] = useState(false)
  const [isOnline, setIsOnline] = useState(true)
  const [acceptingRides, setAcceptingRides] = useState(true)
  const { toast } = useToast();
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null);
  const [uploadedDocs, setUploadedDocs] = useState<{[key: string]: string}>({});

  const handleDocumentUpload = async (docType: string, file: File) => {
    setUploadingDoc(docType);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      const res = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
        credentials: 'include'
      });
      if (!res.ok) throw new Error('Upload failed');
      const data = await res.json();
      setUploadedDocs(prev => ({ ...prev, [docType]: data.url }));
      
      await fetch('/api/driver/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentType: docType, documentUrl: data.url }),
        credentials: 'include'
      });
      
      toast({ title: "Document Uploaded", description: `${docType.replace(/_/g, ' ')} uploaded successfully.` });
    } catch (error) {
      toast({ title: "Upload Failed", description: "Could not upload document. Please try again.", variant: "destructive" });
    } finally {
      setUploadingDoc(null);
    }
  };

  const handleUploadDocument = () => {
    toast({
      title: "Upload Document",
      description: "Click on a specific document to upload it.",
    });
  };

  const handleRequestPayout = () => {
    toast({
      title: "Payout Requested",
      description: "Your payout request has been submitted for processing.",
    });
  };

  const handleSaveWhatsApp = () => {
    setIsEditingWhatsApp(false);
    toast({
      title: "WhatsApp Updated",
      description: `Your WhatsApp number has been updated to ${whatsappNumber}`,
    });
  };

  const earningsData = {
    monthEarnings: 87500,
    tripsThisMonth: 58,
    averageRating: 4.8,
    experienceEarnings: 12000,
    pendingPayout: 15200
  }

  const recentTransfers = [
    { id: "#TRF-1001", route: "JKIA → Westlands", date: "Dec 16", fare: 2500, status: "Completed" },
    { id: "#TRF-1002", route: "Karen → Airport", date: "Dec 16", fare: 3200, status: "In Progress" },
    { id: "#TRF-1003", route: "Mombasa Rd → CBD", date: "Dec 15", fare: 1800, status: "Completed" },
  ]

  const documents = [
    { name: "Profile Photo", key: "profile_photo", status: "Valid", expiry: null, icon: Camera, accept: "image/*" },
    { name: "National ID", key: "national_id", status: "Valid", expiry: null, icon: CreditCard, accept: "image/*,application/pdf" },
    { name: "Driver License", key: "driver_license", status: "Valid", expiry: "Jun 2026", icon: Car, accept: "image/*,application/pdf" },
    { name: "PSV Badge", key: "psv_badge", status: "Valid", expiry: "Aug 2026", icon: BadgeCheck, accept: "image/*,application/pdf" },
    { name: "Good Conduct", key: "good_conduct", status: "Valid", expiry: "Dec 2026", icon: Shield, accept: "image/*,application/pdf" },
    { name: "Insurance", key: "insurance", status: "Expiring Soon", expiry: "Feb 2026", icon: FileText, accept: "image/*,application/pdf" }
  ]

  const upcomingBookings = [
    { id: "BK-001", client: "Sarah M.", pickup: "JKIA Terminal 1", dropoff: "Sarova Stanley", time: "Today, 2:30 PM", fare: 3500 },
    { id: "BK-002", client: "John K.", pickup: "Karen Shopping", dropoff: "Village Market", time: "Today, 5:00 PM", fare: 2200 }
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-2">
            <Card className="border-none shadow-sm mb-6 overflow-hidden">
              <CardContent className="p-0">
                <div className={`p-6 ${isOnline ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-gray-500 to-gray-600'} text-white transition-colors`}>
                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${isOnline ? 'bg-green-300 animate-pulse' : 'bg-gray-400'}`} />
                      <span className="font-bold text-sm">{isOnline ? "Online" : "Offline"}</span>
                    </div>
                    <Switch 
                      checked={isOnline} 
                      onCheckedChange={setIsOnline}
                      className="data-[state=checked]:bg-white/20"
                    />
                  </div>
                  <div className="flex items-center gap-3 mt-4 pt-4 border-t border-white/20">
                    <Zap className="w-5 h-5" />
                    <div className="flex-1">
                      <p className="text-xs opacity-80">Accepting Rides</p>
                      <p className="font-bold text-sm">{acceptingRides ? "Yes" : "No"}</p>
                    </div>
                    <Switch 
                      checked={acceptingRides} 
                      onCheckedChange={setAcceptingRides}
                      disabled={!isOnline}
                      className="data-[state=checked]:bg-white/20"
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "available", label: "Available Jobs", icon: Bell },
              { id: "transfers", label: "My Transfers", icon: Car },
              { id: "experiences", label: "My Experiences", icon: Video },
              { id: "documents", label: "Documents", icon: FileText },
              { id: "earnings", label: "Earnings", icon: DollarSign },
              { id: "referrals", label: "Referrals", icon: Share2 },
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
            
            <div className="pt-4 mt-4 border-t border-gray-100">
              <button
                onClick={() => window.location.href = "/api/logout"}
                className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-red-500 hover:bg-red-50 transition-all"
              >
                <LogOut className="w-5 h-5" />
                <span className="font-medium">Sign Out</span>
              </button>
            </div>
          </aside>

          <main className="flex-1 space-y-8">
            {activeTab === "overview" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">Driver Dashboard</h1>
                    <p className="text-gray-500">Welcome back, David!</p>
                  </div>
                  <Badge className="bg-[#ff7e29] text-white px-4 py-1.5 rounded-full">Active Partner</Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center">
                          <DollarSign className="w-5 h-5 text-[#ff7e29]" />
                        </div>
                        <p className="text-sm text-gray-500">Monthly Earnings</p>
                      </div>
                      <p className="text-2xl font-black text-[#ff7e29]">KES {earningsData.monthEarnings.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-yellow-50 flex items-center justify-center">
                          <Star className="w-5 h-5 text-yellow-500" />
                        </div>
                        <p className="text-sm text-gray-500">Average Rating</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <p className="text-2xl font-black text-yellow-500">{earningsData.averageRating}</p>
                        <Star className="w-5 h-5 fill-yellow-500 text-yellow-500" />
                      </div>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                          <Car className="w-5 h-5 text-blue-600" />
                        </div>
                        <p className="text-sm text-gray-500">Trips Completed</p>
                      </div>
                      <p className="text-2xl font-black">{earningsData.tripsThisMonth}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-xl bg-green-50 flex items-center justify-center">
                          <TrendingUp className="w-5 h-5 text-green-600" />
                        </div>
                        <p className="text-sm text-gray-500">Pending Payout</p>
                      </div>
                      <p className="text-2xl font-black text-green-600">KES {earningsData.pendingPayout.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </div>

                <div className="grid lg:grid-cols-3 gap-6">
                  <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl">
                    <CardHeader className="pb-4">
                      <div className="flex justify-between items-center">
                        <CardTitle className="text-lg font-bold">Upcoming Bookings</CardTitle>
                        <Button onClick={() => setActiveTab("transfers")} variant="ghost" size="sm" className="text-[#ff7e29] font-bold">View All</Button>
                      </div>
                    </CardHeader>
                    <CardContent className="p-0">
                      <div className="divide-y divide-gray-100">
                        {upcomingBookings.map((booking) => (
                          <div key={booking.id} className="p-4 hover:bg-gray-50/50 transition-colors">
                            <div className="flex items-start justify-between mb-3">
                              <div className="flex items-center gap-3">
                                <div className="w-10 h-10 rounded-xl bg-orange-50 flex items-center justify-center font-bold text-[#ff7e29] text-sm">
                                  {booking.client.split(' ')[0][0]}{booking.client.split(' ')[1][0]}
                                </div>
                                <div>
                                  <p className="font-bold text-gray-900">{booking.client}</p>
                                  <p className="text-xs text-gray-500">{booking.time}</p>
                                </div>
                              </div>
                              <p className="font-black text-[#ff7e29]">KES {booking.fare.toLocaleString()}</p>
                            </div>
                            <div className="pl-13 space-y-1">
                              <div className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 rounded-full bg-green-500" />
                                <span className="text-gray-600">{booking.pickup}</span>
                              </div>
                              <div className="flex items-center gap-2 text-sm">
                                <div className="w-2 h-2 rounded-full bg-red-500" />
                                <span className="text-gray-600">{booking.dropoff}</span>
                              </div>
                            </div>
                            <div className="flex gap-2 mt-4">
                              <Button 
                                size="sm" 
                                onClick={async () => {
                                  try {
                                    await fetch(`/api/transfers/${booking.id}/start`, { method: 'POST' });
                                    toast({ title: "Trip Started", description: "GPS tracking is now active and admin notified." });
                                  } catch (e) {
                                    toast({ title: "Error", description: "Failed to start trip", variant: "destructive" });
                                  }
                                }}
                                className="flex-1 bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl"
                              >
                                Start Trip
                              </Button>
                              <Button 
                                size="sm" 
                                variant="destructive"
                                onClick={async () => {
                                  try {
                                    await fetch(`/api/transfers/${booking.id}/end`, { method: 'POST' });
                                    toast({ title: "Trip Ended", description: "A rating prompt has been sent to the client." });
                                  } catch (e) {
                                    toast({ title: "Error", description: "Failed to end trip", variant: "destructive" });
                                  }
                                }}
                                className="flex-1 font-bold rounded-xl"
                              >
                                End Trip
                              </Button>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardHeader className="pb-4">
                      <CardTitle className="text-lg font-bold">Document Status</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {documents.slice(0, 4).map((doc, i) => (
                        <div key={i} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                          <div className="flex items-center gap-3">
                            <doc.icon className="w-4 h-4 text-gray-400" />
                            <span className="text-sm font-medium text-gray-700">{doc.name}</span>
                          </div>
                          <Badge className={`${doc.status === 'Valid' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'} border-none text-[10px] font-bold`}>
                            {doc.status}
                          </Badge>
                        </div>
                      ))}
                      <Button variant="ghost" className="w-full text-[#ff7e29] font-bold" onClick={() => setActiveTab("documents")}>
                        View All Documents <ChevronRight className="w-4 h-4 ml-1" />
                      </Button>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-2 border-green-200 bg-green-50/30 rounded-2xl">
                  <CardContent className="p-6 flex flex-col md:flex-row items-center justify-between gap-6">
                    <div className="flex items-center gap-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <MessageSquare className="w-6 h-6 text-green-600" />
                      </div>
                      <div>
                        <h3 className="font-bold text-lg">WhatsApp Booking Alerts</h3>
                        <p className="text-sm text-gray-600">Get notified about new transfer requests instantly.</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 w-full md:w-auto">
                      <Input value={whatsappNumber} onChange={(e) => setWhatsappNumber(e.target.value)} disabled={!isEditingWhatsApp} className="bg-white rounded-xl" />
                      <Button onClick={() => isEditingWhatsApp ? handleSaveWhatsApp() : setIsEditingWhatsApp(true)} variant={isEditingWhatsApp ? "default" : "outline"} className={`rounded-xl ${isEditingWhatsApp ? "bg-green-600" : "border-green-600 text-green-600"}`}>
                        {isEditingWhatsApp ? "Save" : "Update"}
                      </Button>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white rounded-2xl overflow-hidden">
                  <CardContent className="p-8 flex flex-col justify-between h-full">
                    <div>
                      <h3 className="text-2xl font-bold mb-2">Grow Your Earnings</h3>
                      <p className="opacity-90 text-sm mb-6">Start a virtual tour or record a city highlight video during your trips to earn extra income.</p>
                    </div>
                    <div className="flex gap-3">
                      <Button onClick={() => toast({ title: "Going Live", description: "Preparing live stream..." })} className="flex-1 bg-white text-[#ff7e29] font-bold hover:bg-white/90 rounded-xl h-12"><Radio className="w-4 h-4 mr-2" />Go Live</Button>
                      <Button onClick={handleUploadDocument} className="flex-1 bg-black/20 text-white font-bold hover:bg-black/30 rounded-xl h-12"><Upload className="w-4 h-4 mr-2" />Upload</Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "available" && (
              <AvailableBookingsTab toast={toast} />
            )}

            {activeTab === "documents" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">My Documents</h1>
                    <p className="text-gray-500">Manage your verification documents</p>
                  </div>
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardContent className="p-6 space-y-4">
                    {documents.map((doc, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition-colors" data-testid={`doc-row-${doc.key}`}>
                        <div className="flex items-center gap-4">
                          {uploadedDocs[doc.key] && doc.key === 'profile_photo' ? (
                            <img src={uploadedDocs[doc.key]} alt={doc.name} className="w-12 h-12 rounded-xl object-cover" />
                          ) : uploadedDocs[doc.key] ? (
                            <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shadow-sm">
                              <CheckCircle className="w-6 h-6 text-green-600" />
                            </div>
                          ) : (
                            <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center shadow-sm">
                              <doc.icon className="w-6 h-6 text-gray-500" />
                            </div>
                          )}
                          <div>
                            <p className="font-bold text-gray-900">{doc.name}</p>
                            {doc.expiry && (
                              <p className="text-xs text-gray-500">Expires: {doc.expiry}</p>
                            )}
                          </div>
                        </div>
                        <div className="flex items-center gap-3">
                          <Badge className={`${uploadedDocs[doc.key] ? 'bg-green-50 text-green-600' : doc.status === 'Valid' ? 'bg-green-50 text-green-600' : 'bg-yellow-50 text-yellow-600'} border-none font-bold`}>
                            {uploadedDocs[doc.key] ? 'Uploaded' : doc.status}
                          </Badge>
                          <label className="cursor-pointer">
                            <input 
                              type="file" 
                              accept={doc.accept}
                              className="hidden" 
                              onChange={(e) => {
                                const file = e.target.files?.[0];
                                if (file) handleDocumentUpload(doc.key, file);
                              }}
                              data-testid={`input-upload-${doc.key}`}
                            />
                            {uploadingDoc === doc.key ? (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-[#ff7e29] font-bold">
                                <Clock className="w-4 h-4 animate-spin" /> Uploading...
                              </span>
                            ) : (
                              <span className="inline-flex items-center gap-1 px-3 py-1.5 text-sm text-[#ff7e29] font-bold rounded-xl hover:bg-[#ff7e29]/10">
                                <Upload className="w-4 h-4" /> {uploadedDocs[doc.key] ? 'Replace' : 'Upload'}
                              </span>
                            )}
                          </label>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                <Card className="border-2 border-yellow-200 bg-yellow-50/30 rounded-2xl">
                  <CardContent className="p-6 flex items-start gap-4">
                    <AlertTriangle className="w-6 h-6 text-yellow-600 shrink-0 mt-1" />
                    <div>
                      <h3 className="font-bold text-lg text-yellow-800">Document Expiring Soon</h3>
                      <p className="text-sm text-yellow-700">Your Insurance document expires in February 2026. Please upload a renewed copy to avoid service interruption.</p>
                      <label className="cursor-pointer inline-block">
                        <input 
                          type="file" 
                          accept="image/*,application/pdf"
                          className="hidden" 
                          onChange={(e) => {
                            const file = e.target.files?.[0];
                            if (file) handleDocumentUpload('insurance', file);
                          }}
                        />
                        <span className="inline-flex items-center gap-2 mt-4 px-4 py-2 bg-yellow-600 hover:bg-yellow-700 text-white font-bold rounded-xl">
                          <Upload className="w-4 h-4" /> Update Insurance
                        </span>
                      </label>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "transfers" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold">My Transfers</h1>
                  <p className="text-gray-500">View and manage your transfer bookings</p>
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-100">
                      {recentTransfers.map((trf) => (
                        <div key={trf.id} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                              <Car className="w-6 h-6 text-[#ff7e29]" />
                            </div>
                            <div>
                              <p className="font-bold text-gray-900">{trf.route}</p>
                              <p className="text-sm text-gray-500">{trf.id} • {trf.date}</p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-lg text-[#ff7e29]">KES {trf.fare.toLocaleString()}</p>
                            <Badge className={`${trf.status === 'Completed' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'} border-none font-bold text-[10px]`}>
                              {trf.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "earnings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold">Earnings</h1>
                  <p className="text-gray-500">Track your income and payouts</p>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white">
                    <CardContent className="p-6">
                      <p className="text-sm opacity-80 mb-2">Total Earnings (This Month)</p>
                      <p className="text-3xl font-black">KES {earningsData.monthEarnings.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-2">Pending Payout</p>
                      <p className="text-3xl font-black text-green-600">KES {earningsData.pendingPayout.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-2">Experience Bonus</p>
                      <p className="text-3xl font-black text-purple-600">KES {earningsData.experienceEarnings.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Payout History</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {[
                        { date: "Dec 1, 2025", amount: 45000, method: "M-Pesa" },
                        { date: "Nov 15, 2025", amount: 38500, method: "M-Pesa" },
                        { date: "Nov 1, 2025", amount: 52000, method: "M-Pesa" }
                      ].map((payout, i) => (
                        <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                          <div>
                            <p className="font-bold text-gray-900">KES {payout.amount.toLocaleString()}</p>
                            <p className="text-sm text-gray-500">{payout.date}</p>
                          </div>
                          <Badge className="bg-green-50 text-green-600 border-none font-bold">
                            {payout.method}
                          </Badge>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "experiences" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold">My Experiences</h1>
                  <p className="text-gray-500">Manage your virtual tours and experience bookings</p>
                </div>
                <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-br from-purple-600 to-purple-700 text-white">
                  <CardContent className="p-8 text-center">
                    <Video className="w-16 h-16 mx-auto mb-4 opacity-80" />
                    <h3 className="text-2xl font-bold mb-2">Start Creating Experiences</h3>
                    <p className="opacity-80 mb-6">Record virtual tours, city highlights, or go live to earn extra income.</p>
                    <div className="flex gap-3 justify-center">
                      <Button onClick={() => toast({ title: "Going Live", description: "Preparing live stream..." })} className="bg-white text-purple-600 font-bold hover:bg-white/90 rounded-xl">
                        <Radio className="w-4 h-4 mr-2" /> Go Live
                      </Button>
                      <Button onClick={handleUploadDocument} className="bg-white/20 text-white font-bold hover:bg-white/30 rounded-xl">
                        <Upload className="w-4 h-4 mr-2" /> Upload Video
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "referrals" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold">Referral Program</h1>
                  <p className="text-gray-500">Earn money by referring new drivers</p>
                </div>
                <Card className="border-none shadow-sm rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <Share2 className="w-16 h-16 mx-auto mb-4 text-[#ff7e29]" />
                    <h3 className="text-2xl font-bold mb-2">Share Your Code</h3>
                    <p className="text-gray-500 mb-6">Earn KES 2,000 for every driver who joins using your code.</p>
                    <div className="bg-gray-100 rounded-xl p-4 inline-block mb-6">
                      <p className="text-2xl font-black text-[#ff7e29]">DAVID2025</p>
                    </div>
                    <div className="flex gap-3 justify-center">
                      <Button onClick={() => { navigator.clipboard.writeText("DAVID2025"); toast({ title: "Code Copied!", description: "Referral code copied to clipboard" }); }} className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold rounded-xl">
                        Copy Code
                      </Button>
                      <Button onClick={() => window.open("https://wa.me/?text=Join%20Jambo%20Xpress%20and%20use%20my%20code%20DAVID2025%20to%20earn%20KES%202000!", "_blank")} variant="outline" className="font-bold rounded-xl border-[#ff7e29] text-[#ff7e29]">
                        Share via WhatsApp
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}
          </main>
        </div>
      </div>
    </div>
  )
}

interface AvailableBooking {
  id: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  amount: number;
  passengers: number;
  vehicleType: string;
  transferType: string;
}

function AvailableBookingsTab({ toast }: { toast: any }) {
  const queryClient = useQueryClient();
  
  const { data, isLoading } = useQuery<{ transfers: AvailableBooking[], experiences: any[] }>({
    queryKey: ['/api/driver/available-bookings'],
    refetchInterval: 5000
  });

  const claimTransferMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/driver/claim-transfer/${id}`, { method: 'POST' });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to claim booking');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/driver/available-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['/api/driver/my-bookings'] });
      toast({ title: "Booking Claimed!", description: "This trip has been assigned to you." });
    },
    onError: (error: Error) => {
      toast({ title: "Could not claim", description: error.message, variant: "destructive" });
    }
  });

  const claimExperienceMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/driver/claim-experience/${id}`, { method: 'POST' });
      if (!res.ok) {
        const error = await res.json();
        throw new Error(error.error || 'Failed to claim booking');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/driver/available-bookings'] });
      queryClient.invalidateQueries({ queryKey: ['/api/driver/my-bookings'] });
      toast({ title: "Experience Claimed!", description: "This experience has been assigned to you." });
    },
    onError: (error: Error) => {
      toast({ title: "Could not claim", description: error.message, variant: "destructive" });
    }
  });

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">Available Jobs</h1>
        <p className="text-gray-500">Claim bookings approved by admin. First come, first served!</p>
      </div>

      <Card className="border-none shadow-sm rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Car className="w-5 h-5 text-[#ff7e29]" />
            Available Transfers
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading available bookings...</div>
          ) : data?.transfers && data.transfers.length > 0 ? (
            <div className="space-y-4">
              {data.transfers.map((booking) => (
                <div key={booking.id} className="p-4 bg-gray-50 rounded-xl border-2 border-transparent hover:border-[#ff7e29] transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <Badge className="bg-orange-100 text-[#ff7e29] text-xs">{booking.transferType}</Badge>
                        <Badge variant="outline" className="text-xs">{booking.vehicleType}</Badge>
                      </div>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-green-500" />
                          <span className="text-sm font-medium">{booking.pickup}</span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 rounded-full bg-red-500" />
                          <span className="text-sm font-medium">{booking.dropoff}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {booking.date}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {booking.time}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {booking.passengers} pax</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <p className="text-xl font-black text-[#ff7e29]">KES {booking.amount?.toLocaleString()}</p>
                      <Button 
                        onClick={() => claimTransferMutation.mutate(booking.id)}
                        disabled={claimTransferMutation.isPending}
                        className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold rounded-xl"
                        data-testid={`button-claim-transfer-${booking.id}`}
                      >
                        {claimTransferMutation.isPending ? "Claiming..." : "Claim This Job"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Bell className="w-12 h-12 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">No available transfers right now</p>
              <p className="text-xs text-gray-400 mt-1">New jobs will appear here when approved by admin</p>
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <Video className="w-5 h-5 text-blue-600" />
            Available Experiences
          </CardTitle>
        </CardHeader>
        <CardContent>
          {isLoading ? (
            <div className="text-center py-8 text-gray-500">Loading...</div>
          ) : data?.experiences && data.experiences.length > 0 ? (
            <div className="space-y-4">
              {data.experiences.map((exp: any) => (
                <div key={exp.id} className="p-4 bg-gray-50 rounded-xl border-2 border-transparent hover:border-blue-500 transition-colors">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex-1">
                      <p className="font-bold text-gray-900">{exp.experienceId}</p>
                      <div className="flex items-center gap-4 mt-2 text-xs text-gray-500">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {exp.date}</span>
                        <span className="flex items-center gap-1"><User className="w-3 h-3" /> {exp.participants} pax</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-end gap-2">
                      <p className="text-xl font-black text-blue-600">KES {exp.totalAmount?.toLocaleString()}</p>
                      <Button 
                        onClick={() => claimExperienceMutation.mutate(exp.id)}
                        disabled={claimExperienceMutation.isPending}
                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold rounded-xl"
                        data-testid={`button-claim-experience-${exp.id}`}
                      >
                        {claimExperienceMutation.isPending ? "Claiming..." : "Claim This Job"}
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <Video className="w-12 h-12 mx-auto text-gray-300 mb-4" />
              <p className="text-gray-500 font-medium">No available experiences right now</p>
              <p className="text-xs text-gray-400 mt-1">New experiences will appear here when approved</p>
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
}
