"use client"

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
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
  MessageSquare,
  Download,
  Heart,
  Bookmark,
  Receipt,
  Car,
  Plane,
  Mountain,
  ArrowRight,
  LogOut,
  ThumbsUp
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  const handleWatchNow = () => setLocation("/virtual-tours");
  const handleReceipt = (id: string) => {
    toast({
      title: "Receipt Downloaded",
      description: `Receipt for booking ${id} has been downloaded.`,
    });
  };
  const handleBookNow = () => setLocation("/safaris");
  const handleExplore = () => setLocation("/safaris");
  const handleUpgrade = () => {
    toast({
      title: "Premium Upgrade",
      description: "Redirecting to payment page...",
    });
  };

  const upcomingBookings = [
    { id: "BK-001", title: "Maasai Mara Migration Safari", date: "Jan 12, 2026", type: "Safari", status: "Confirmed", price: 85000, icon: Mountain },
    { id: "BK-002", title: "Nairobi Airport Transfer", date: "Jan 12, 2026", type: "Transfer", status: "Confirmed", price: 3500, icon: Plane }
  ];

  const pastBookings = [
    { id: "BK-003", title: "JKIA to Karen Transfer", date: "Dec 20, 2025", type: "Transfer", status: "Completed", price: 4200, rating: 5, icon: Car },
    { id: "BK-004", title: "Amboseli Safari Day Trip", date: "Dec 15, 2025", type: "Safari", status: "Completed", price: 12000, rating: 5, icon: Mountain },
    { id: "BK-005", title: "Diani Beach Resort Transfer", date: "Nov 28, 2025", type: "Transfer", status: "Completed", price: 6500, rating: 4, icon: Car },
    { id: "BK-006", title: "Lake Nakuru Full Day Tour", date: "Nov 15, 2025", type: "Safari", status: "Completed", price: 15000, rating: 5, icon: Mountain }
  ];

  const savedTrips = [
    { id: "ST-001", title: "7-Day Mara & Amboseli Combo", price: 185000, saved: "Dec 28, 2025" },
    { id: "ST-002", title: "Diani Beach Weekend Getaway", price: 45000, saved: "Dec 22, 2025" }
  ];

  const [showRating, setShowRating] = useState(false);
  const [rating, setRating] = useState(0);

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        {/* Rating Prompt Dialog */}
        <Dialog open={showRating} onOpenChange={setShowRating}>
          <DialogContent className="sm:max-w-md rounded-[2rem] border-none p-8">
            <DialogHeader className="items-center text-center">
              <div className="w-20 h-20 bg-orange-50 rounded-full flex items-center justify-center mb-4">
                <ThumbsUp className="w-10 h-10 text-[#ff7e29]" />
              </div>
              <DialogTitle className="text-2xl font-black">Rate Your Experience</DialogTitle>
              <DialogDescription className="font-medium pt-2">
                How was your recent transfer from JKIA? Your feedback helps us improve Jambo Xpress.
              </DialogDescription>
            </DialogHeader>
            <div className="flex justify-center gap-2 my-8">
              {[1, 2, 3, 4, 5].map((star) => (
                <button
                  key={star}
                  onClick={() => setRating(star)}
                  className="transition-transform active:scale-95"
                >
                  <Star 
                    className={`w-10 h-10 ${star <= rating ? "fill-yellow-400 text-yellow-400" : "text-gray-200"}`} 
                  />
                </button>
              ))}
            </div>
            <div className="flex flex-col gap-3">
              <Button 
                onClick={() => {
                  toast({ title: "Feedback Received", description: "Thank you for rating your experience!" });
                  setShowRating(false);
                }}
                className="w-full h-12 rounded-xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-black"
              >
                Submit Rating
              </Button>
              <Button 
                variant="ghost" 
                onClick={() => setShowRating(false)}
                className="w-full h-12 rounded-xl text-gray-400 font-bold"
              >
                Maybe Later
              </Button>
            </div>
          </DialogContent>
        </Dialog>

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

        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-2">
            {[
              { id: "bookings", label: "My Bookings", icon: Calendar },
              { id: "history", label: "Booking History", icon: History },
              { id: "saved", label: "Saved Trips", icon: Bookmark },
              { id: "virtual", label: "Virtual Pass", icon: Video },
              { id: "settings", label: "Settings", icon: ShieldCheck },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                  activeTab === tab.id ? "bg-orange-600 text-white shadow-lg" : "text-gray-700 hover:bg-white hover:shadow-sm"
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

          <div className="flex-1 space-y-8">
            {activeTab === "bookings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden">
                  <CardHeader className="p-6 border-b border-gray-50">
                    <CardTitle className="text-xl font-black">Upcoming Adventures</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-50">
                      {upcomingBookings.map((booking, i) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
                              <booking.icon className="w-7 h-7 text-orange-600" />
                            </div>
                            <div>
                              <p className="font-black text-gray-900">{booking.title}</p>
                              <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">{booking.date} • {booking.type}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-black text-gray-900">KES {booking.price.toLocaleString()}</p>
                              <Badge className="bg-green-50 text-green-600 border-none font-black text-[10px] tracking-widest uppercase">
                                {booking.status}
                              </Badge>
                            </div>
                            <Button variant="ghost" size="icon" className="rounded-xl"><ChevronRight className="w-5 h-5" /></Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-6">
                  <Card className="border-none shadow-sm rounded-[2rem] bg-white p-6">
                    <h3 className="text-lg font-black mb-4 flex items-center gap-2"><Video className="w-5 h-5 text-blue-600" /> Virtual Pass</h3>
                    <p className="text-sm font-bold text-gray-500 mb-6">Enjoy unlimited 4K access to all live safaris and historical tours.</p>
                    <Button onClick={handleWatchNow} className="w-full h-12 rounded-xl bg-gray-900 text-white font-black hover:bg-gray-800">Watch Now</Button>
                  </Card>
                  <Card className="border-none shadow-sm rounded-[2rem] bg-white p-6">
                    <h3 className="text-lg font-black mb-4 flex items-center gap-2"><History className="w-5 h-5 text-purple-600" /> Recent Activity</h3>
                    <div className="space-y-4">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-bold">Earned Points</span>
                        <span className="text-green-600 font-black">+150 pts</span>
                      </div>
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-500 font-bold">Review Left</span>
                        <span className="text-blue-600 font-black">5 Stars</span>
                      </div>
                    </div>
                  </Card>
                </div>

                <Card className="border-none shadow-sm rounded-[2rem] bg-orange-600 text-white p-8">
                  <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    <div>
                      <h3 className="text-2xl font-black mb-2">Upgrade to Premium Member</h3>
                      <p className="text-orange-100 font-bold leading-relaxed">Unlock free airport transfers, private virtual tours, and 2x loyalty points.</p>
                    </div>
                    <Button onClick={handleUpgrade} className="h-14 px-8 rounded-2xl bg-white text-orange-600 font-black hover:bg-orange-50 border-none shadow-xl whitespace-nowrap">
                      Upgrade Now $29
                    </Button>
                  </div>
                </Card>
              </motion.div>
            )}

            {activeTab === "history" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">Booking History</h2>
                    <p className="text-gray-500 font-medium">View your past trips and download receipts</p>
                  </div>
                </div>

                <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden">
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-50">
                      {pastBookings.map((booking, i) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                              <booking.icon className="w-7 h-7 text-gray-500" />
                            </div>
                            <div>
                              <p className="font-black text-gray-900">{booking.title}</p>
                              <div className="flex items-center gap-3 mt-1">
                                <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{booking.date}</span>
                                <span className="text-xs font-bold text-gray-400">•</span>
                                <div className="flex items-center gap-1">
                                  {[...Array(booking.rating)].map((_, j) => (
                                    <Star key={j} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
                                  ))}
                                </div>
                              </div>
                            </div>
                          </div>
                          <div className="flex items-center gap-4">
                            <div className="text-right">
                              <p className="font-black text-gray-900">KES {booking.price.toLocaleString()}</p>
                              <Badge className="bg-gray-100 text-gray-600 border-none font-bold text-[10px]">
                                {booking.status}
                              </Badge>
                            </div>
                            <Button onClick={() => handleReceipt(booking.id)} variant="outline" size="sm" className="rounded-xl font-bold">
                              <Receipt className="w-4 h-4 mr-2" /> Receipt
                            </Button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="flex justify-center">
                  <Button onClick={() => toast({ title: "Loading...", description: "Fetching more booking history" })} variant="outline" className="rounded-xl font-bold">
                    Load More History
                  </Button>
                </div>
              </motion.div>
            )}

            {activeTab === "saved" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h2 className="text-2xl font-black text-gray-900">Saved Trips</h2>
                    <p className="text-gray-500 font-medium">Your wishlist of dream adventures</p>
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  {savedTrips.map((trip, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden hover:shadow-md transition-shadow">
                      <div className="aspect-[16/9] bg-gradient-to-br from-orange-100 to-orange-50 flex items-center justify-center relative">
                        <Mountain className="w-16 h-16 text-orange-300" />
                        <Button onClick={() => toast({ title: "Removed from Wishlist", description: "Trip removed from your saved trips" })} variant="ghost" size="icon" className="absolute top-4 right-4 rounded-full bg-white/80 hover:bg-white">
                          <Heart className="w-5 h-5 text-red-500 fill-red-500" />
                        </Button>
                      </div>
                      <CardContent className="p-6">
                        <h3 className="font-black text-gray-900 text-lg mb-2">{trip.title}</h3>
                        <p className="text-xs text-gray-400 font-bold mb-4">Saved on {trip.saved}</p>
                        <div className="flex items-center justify-between">
                          <p className="text-xl font-black text-orange-600">KES {trip.price.toLocaleString()}</p>
                          <Button onClick={handleBookNow} className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-bold">
                            Book Now <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <Card className="border-2 border-dashed border-gray-200 rounded-[2rem] p-8 text-center hover:border-orange-300 transition-colors cursor-pointer">
                  <Bookmark className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                  <h3 className="text-lg font-black text-gray-400 mb-2">Browse More Adventures</h3>
                  <p className="text-sm text-gray-400 mb-4">Explore our safaris and experiences</p>
                  <Button onClick={handleExplore} variant="outline" className="rounded-xl font-bold border-orange-200 text-orange-600">
                    Explore Now
                  </Button>
                </Card>
              </motion.div>
            )}

            {activeTab === "virtual" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">Virtual Pass</h2>
                  <p className="text-gray-500 font-medium">Access live safaris and virtual tours</p>
                </div>

                <Card className="border-none shadow-sm rounded-[2rem] bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8">
                  <Video className="w-16 h-16 mb-4 opacity-80" />
                  <h3 className="text-2xl font-bold mb-2">Unlimited Virtual Access</h3>
                  <p className="opacity-80 mb-6">Watch live safaris, virtual tours, and exclusive behind-the-scenes content in stunning 4K.</p>
                  <Button onClick={handleWatchNow} className="bg-white text-blue-600 font-bold hover:bg-blue-50 rounded-xl">
                    Start Watching
                  </Button>
                </Card>

                <div className="grid md:grid-cols-3 gap-6">
                  {[
                    { title: "Live Safari Now", viewers: 234, host: "Mike O." },
                    { title: "Nairobi City Tour", viewers: 156, host: "Sarah W." },
                    { title: "Diani Beach Sunset", viewers: 89, host: "Peter K." }
                  ].map((stream, i) => (
                    <Card key={i} className="border-none shadow-sm rounded-2xl overflow-hidden">
                      <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
                        <Video className="w-10 h-10 text-gray-300" />
                        <Badge className="absolute top-3 left-3 bg-red-500 text-white border-none font-bold text-[10px]">
                          LIVE
                        </Badge>
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-bold text-gray-900">{stream.title}</h4>
                        <p className="text-xs text-gray-500">{stream.viewers} viewers • {stream.host}</p>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">Settings</h2>
                  <p className="text-gray-500 font-medium">Manage your account preferences</p>
                </div>

                <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
                  <h3 className="text-lg font-black mb-6">Quick Actions</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Contact Support", icon: MessageSquare },
                      { label: "Payment Methods", icon: CreditCard },
                      { label: "Security Settings", icon: ShieldCheck },
                      { label: "Notification Preferences", icon: Calendar }
                    ].map((action, i) => (
                      <Button 
                        key={i} 
                        variant="outline" 
                        onClick={() => toast({ title: action.label, description: `Opening ${action.label}...` })}
                        className="w-full h-14 justify-between rounded-xl border-gray-100 font-bold text-gray-600 hover:bg-gray-50"
                      >
                        <span className="flex items-center gap-3">
                          <action.icon className="w-5 h-5 text-gray-400" /> {action.label}
                        </span>
                        <ChevronRight className="w-5 h-5 text-gray-400" />
                      </Button>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
