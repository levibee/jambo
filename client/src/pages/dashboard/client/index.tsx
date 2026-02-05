"use client"

import { useState } from "react";
import { motion } from "framer-motion";
import { useLocation } from "wouter";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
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
  ThumbsUp,
  AlertCircle,
  RefreshCw,
  Loader2,
  Eye,
  Camera,
  Upload,
  User
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"

interface DashboardSummary {
  upcomingBookings: number;
  activeAccessCount: number;
  unpaidBookings: number;
  paymentStatus: 'ok' | 'action_required';
}

interface DashboardBooking {
  id: string;
  bookingType: 'transfer' | 'safari' | 'experience';
  status: string;
  paymentStatus: string;
  cta: string;
  ctaLabel: string;
  isUpcoming: boolean;
  date?: string;
  startDate?: string;
  pickup?: string;
  dropoff?: string;
  safariName?: string;
  experienceName?: string;
  estimatedPrice?: number;
  totalPrice?: number;
  createdAt?: string;
}

interface VirtualAccessItem {
  id: number;
  experienceId: number;
  experienceName: string;
  accessStart: string;
  accessEnd: string;
  daysRemaining: number;
  isExpired: boolean;
  cta: 'watch' | 'renew' | 'renew_highlight';
  ctaLabel: string;
}

interface UpgradeSuggestion {
  id: string;
  type: string;
  targetType: string;
  shown: boolean;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
}

export default function ClientDashboard() {
  const [activeTab, setActiveTab] = useState("bookings");
  const [, setLocation] = useLocation();
  const { toast } = useToast();

  // Fetch dashboard summary
  const { data: summary, isLoading: summaryLoading } = useQuery<DashboardSummary>({
    queryKey: ['/api/dashboard/summary'],
  });

  // Fetch dashboard bookings
  const { data: bookingsData, isLoading: bookingsLoading } = useQuery<{ bookings: DashboardBooking[] }>({
    queryKey: ['/api/dashboard/bookings'],
  });

  // Fetch virtual access
  const { data: virtualAccessData, isLoading: virtualLoading } = useQuery<{ accessItems: VirtualAccessItem[] }>({
    queryKey: ['/api/dashboard/virtual-access'],
  });

  // Fetch upgrade suggestions
  const { data: suggestionsData } = useQuery<{ suggestions: UpgradeSuggestion[] }>({
    queryKey: ['/api/upgrade-suggestions'],
  });

  // Dismiss suggestion mutation
  const dismissSuggestionMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('POST', `/api/upgrade-suggestions/${id}/dismiss`, {});
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/upgrade-suggestions'] });
    },
  });

  // Click suggestion mutation
  const clickSuggestionMutation = useMutation({
    mutationFn: async (id: string) => {
      return apiRequest('POST', `/api/upgrade-suggestions/${id}/click`, {});
    },
  });

  // Payment retry mutation
  const retryPaymentMutation = useMutation({
    mutationFn: async ({ bookingId, bookingType }: { bookingId: string; bookingType: string }) => {
      return apiRequest('POST', '/api/payments/retry', { bookingId, bookingType });
    },
    onSuccess: () => {
      toast({
        title: "Payment Retry Initiated",
        description: "Please complete your payment to confirm your booking.",
      });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/bookings'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/summary'] });
    },
    onError: (error: any) => {
      toast({
        title: "Payment Retry Failed",
        description: error.message || "Please try again later.",
        variant: "destructive",
      });
    },
  });

  // Profile picture upload state
  const [uploadingProfilePic, setUploadingProfilePic] = useState(false);
  
  // Fetch current user profile
  const { data: userData } = useQuery<{ user: any }>({
    queryKey: ['/api/auth/user'],
  });

  // Profile update mutation
  const updateProfileMutation = useMutation({
    mutationFn: async (data: { phone?: string; profileImageUrl?: string }) => {
      return apiRequest('PATCH', '/api/user/profile', data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/auth/user'] });
      toast({ title: "Profile Updated", description: "Your profile has been updated successfully." });
    },
    onError: (error: any) => {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    },
  });

  const handleProfilePictureUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast({ title: "Invalid File Type", description: "Please upload a JPG, PNG, WebP, or GIF image.", variant: "destructive" });
      return;
    }
    
    if (file.size > 10 * 1024 * 1024) {
      toast({ title: "File Too Large", description: "Please upload an image smaller than 10MB.", variant: "destructive" });
      return;
    }
    
    setUploadingProfilePic(true);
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
      updateProfileMutation.mutate({ profileImageUrl: data.url });
    } catch (error) {
      toast({ title: "Upload Failed", description: "Could not upload image. Please try again.", variant: "destructive" });
    } finally {
      setUploadingProfilePic(false);
    }
  };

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
    setLocation("/pricing");
  };

  const handleRetryPayment = (bookingId: string, bookingType: string) => {
    retryPaymentMutation.mutate({ bookingId, bookingType });
  };

  const handleWhatsAppReminder = (booking: DashboardBooking) => {
    const bookingDate = booking.date || booking.startDate || '';
    const bookingTitle = booking.safariName || booking.experienceName || `${booking.pickup} to ${booking.dropoff}`;
    const message = encodeURIComponent(`Hello! Just a reminder about my upcoming booking:\n\n${bookingTitle}\nDate: ${bookingDate}\n\nThank you!`);
    window.open(`https://wa.me/254700000000?text=${message}`, '_blank');
  };

  const getBookingIcon = (type: string) => {
    switch (type) {
      case 'transfer': return Car;
      case 'safari': return Mountain;
      case 'experience': return Star;
      default: return Calendar;
    }
  };

  const getBookingTitle = (booking: DashboardBooking) => {
    if (booking.safariName) return booking.safariName;
    if (booking.experienceName) return booking.experienceName;
    if (booking.pickup && booking.dropoff) return `${booking.pickup} to ${booking.dropoff}`;
    return 'Booking';
  };

  const getPaymentStatusBadge = (status: string) => {
    switch (status) {
      case 'paid':
      case 'completed':
        return <Badge className="bg-green-50 text-green-600 border-none font-black text-[10px] tracking-widest uppercase">Paid</Badge>;
      case 'failed':
        return <Badge className="bg-red-50 text-red-600 border-none font-black text-[10px] tracking-widest uppercase">Failed</Badge>;
      case 'unpaid':
        return <Badge className="bg-orange-50 text-orange-600 border-none font-black text-[10px] tracking-widest uppercase">Unpaid</Badge>;
      default:
        return <Badge className="bg-gray-50 text-gray-600 border-none font-black text-[10px] tracking-widest uppercase">Pending</Badge>;
    }
  };

  const bookings = bookingsData?.bookings || [];
  const upcomingBookings = bookings.filter(b => b.isUpcoming);
  const pastBookings = bookings.filter(b => !b.isUpcoming);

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
          <div className="flex items-center gap-3">
            {summaryLoading ? (
              <Skeleton className="h-16 w-48 rounded-2xl" />
            ) : (
              <>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 flex items-center justify-center">
                    <Calendar className="w-5 h-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Upcoming</p>
                    <p className="text-lg font-black text-gray-900 leading-none">{summary?.upcomingBookings || 0}</p>
                  </div>
                </div>
                <div className="bg-white px-4 py-3 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                    <Video className="w-5 h-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-1">Active Access</p>
                    <p className="text-lg font-black text-gray-900 leading-none">{summary?.activeAccessCount || 0}</p>
                  </div>
                </div>
                {summary?.paymentStatus === 'action_required' && (
                  <div className="bg-red-50 px-4 py-3 rounded-2xl shadow-sm border border-red-100 flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                      <AlertCircle className="w-5 h-5 text-red-600" />
                    </div>
                    <div>
                      <p className="text-[10px] font-black text-red-500 uppercase tracking-widest leading-none mb-1">Action Required</p>
                      <p className="text-lg font-black text-red-600 leading-none">{summary?.unpaidBookings} unpaid</p>
                    </div>
                  </div>
                )}
              </>
            )}
          </div>
        </div>

        {/* Upgrade Suggestions */}
        {suggestionsData?.suggestions && suggestionsData.suggestions.length > 0 && (
          <div className="mb-8 space-y-4">
            {suggestionsData.suggestions.slice(0, 2).map((suggestion) => (
              <Card key={suggestion.id} className="border-none shadow-sm rounded-2xl bg-gradient-to-r from-orange-50 to-yellow-50 overflow-hidden">
                <CardContent className="p-6 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-orange-100 flex items-center justify-center">
                      {suggestion.targetType === 'safari' && <Mountain className="w-6 h-6 text-orange-600" />}
                      {suggestion.targetType === 'virtual' && <Video className="w-6 h-6 text-purple-600" />}
                      {suggestion.targetType === 'subscription' && <Star className="w-6 h-6 text-yellow-600" />}
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900">{suggestion.title}</h3>
                      <p className="text-sm text-gray-600">{suggestion.description}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Button 
                      onClick={() => {
                        clickSuggestionMutation.mutate(suggestion.id);
                        setLocation(suggestion.ctaLink);
                      }}
                      className="bg-orange-500 hover:bg-orange-600 rounded-xl"
                    >
                      {suggestion.ctaText}
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="icon"
                      className="rounded-xl"
                      onClick={() => dismissSuggestionMutation.mutate(suggestion.id)}
                    >
                      <ChevronRight className="w-5 h-5 rotate-90" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}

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
                    {bookingsLoading ? (
                      <div className="p-6 space-y-4">
                        <Skeleton className="h-20 w-full rounded-xl" />
                        <Skeleton className="h-20 w-full rounded-xl" />
                      </div>
                    ) : upcomingBookings.length === 0 ? (
                      <div className="p-8 text-center">
                        <Calendar className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No upcoming bookings</p>
                        <Button onClick={handleBookNow} className="mt-4 bg-orange-500 hover:bg-orange-600 rounded-xl">
                          Book Your First Adventure
                        </Button>
                      </div>
                    ) : (
                      <div className="divide-y divide-gray-50">
                        {upcomingBookings.map((booking, i) => {
                          const BookingIcon = getBookingIcon(booking.bookingType);
                          const price = booking.estimatedPrice || booking.totalPrice || 0;
                          const bookingDate = booking.date || booking.startDate || '';
                          
                          return (
                            <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-orange-50 flex items-center justify-center">
                                  <BookingIcon className="w-7 h-7 text-orange-600" />
                                </div>
                                <div>
                                  <p className="font-black text-gray-900">{getBookingTitle(booking)}</p>
                                  <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mt-1">
                                    {bookingDate} • {booking.bookingType}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <p className="font-black text-gray-900">KES {price.toLocaleString()}</p>
                                  {getPaymentStatusBadge(booking.paymentStatus)}
                                </div>
                                {booking.cta === 'retry' && (
                                  <Button 
                                    onClick={() => handleRetryPayment(booking.id, booking.bookingType)}
                                    disabled={retryPaymentMutation.isPending}
                                    className="bg-red-500 hover:bg-red-600 rounded-xl"
                                  >
                                    {retryPaymentMutation.isPending ? (
                                      <Loader2 className="w-4 h-4 animate-spin" />
                                    ) : (
                                      <><RefreshCw className="w-4 h-4 mr-2" /> Retry</>
                                    )}
                                  </Button>
                                )}
                                {booking.cta === 'pay' && (
                                  <Button 
                                    onClick={() => handleRetryPayment(booking.id, booking.bookingType)}
                                    className="bg-orange-500 hover:bg-orange-600 rounded-xl"
                                  >
                                    <CreditCard className="w-4 h-4 mr-2" /> Pay Now
                                  </Button>
                                )}
                                {booking.cta === 'whatsapp' && (
                                  <Button 
                                    onClick={() => handleWhatsAppReminder(booking)}
                                    variant="outline"
                                    className="border-green-500 text-green-600 hover:bg-green-50 rounded-xl"
                                  >
                                    <MessageSquare className="w-4 h-4 mr-2" /> Remind
                                  </Button>
                                )}
                                {booking.cta === 'view' && (
                                  <Button variant="ghost" size="icon" className="rounded-xl">
                                    <Eye className="w-5 h-5" />
                                  </Button>
                                )}
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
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
                    {bookingsLoading ? (
                      <div className="p-6 space-y-4">
                        <Skeleton className="h-20 w-full rounded-xl" />
                        <Skeleton className="h-20 w-full rounded-xl" />
                      </div>
                    ) : pastBookings.length === 0 ? (
                      <div className="p-8 text-center">
                        <History className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No past bookings yet</p>
                      </div>
                    ) : (
                      <div className="divide-y divide-gray-50">
                        {pastBookings.map((booking, i) => {
                          const BookingIcon = getBookingIcon(booking.bookingType);
                          const price = booking.estimatedPrice || booking.totalPrice || 0;
                          const bookingDate = booking.date || booking.startDate || '';
                          
                          return (
                            <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                              <div className="flex items-center gap-4">
                                <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center">
                                  <BookingIcon className="w-7 h-7 text-gray-500" />
                                </div>
                                <div>
                                  <p className="font-black text-gray-900">{getBookingTitle(booking)}</p>
                                  <div className="flex items-center gap-3 mt-1">
                                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">{bookingDate}</span>
                                    <span className="text-xs font-bold text-gray-400">•</span>
                                    <span className="text-xs font-bold text-gray-400 uppercase">{booking.bookingType}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex items-center gap-4">
                                <div className="text-right">
                                  <p className="font-black text-gray-900">KES {price.toLocaleString()}</p>
                                  {getPaymentStatusBadge(booking.paymentStatus)}
                                </div>
                                <Button onClick={() => handleReceipt(booking.id)} variant="outline" size="sm" className="rounded-xl font-bold">
                                  <Receipt className="w-4 h-4 mr-2" /> Receipt
                                </Button>
                              </div>
                            </div>
                          );
                        })}
                      </div>
                    )}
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

                <Card className="border-none shadow-sm rounded-[2rem] bg-gradient-to-br from-purple-600 to-purple-700 text-white p-8">
                  <Video className="w-16 h-16 mb-4 opacity-80" />
                  <h3 className="text-2xl font-bold mb-2">Virtual Experiences</h3>
                  <p className="opacity-80 mb-6">Watch live safaris, virtual tours, and exclusive behind-the-scenes content in stunning 4K.</p>
                  <Button onClick={handleWatchNow} className="bg-white text-purple-600 font-bold hover:bg-purple-50 rounded-xl">
                    Browse Experiences
                  </Button>
                </Card>

                <Card className="border-none shadow-sm rounded-[2rem] bg-white overflow-hidden">
                  <CardHeader className="p-6 border-b border-gray-50">
                    <CardTitle className="text-xl font-black">Your Access Passes</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    {virtualLoading ? (
                      <div className="p-6 space-y-4">
                        <Skeleton className="h-20 w-full rounded-xl" />
                        <Skeleton className="h-20 w-full rounded-xl" />
                      </div>
                    ) : !virtualAccessData?.accessItems?.length ? (
                      <div className="p-8 text-center">
                        <Video className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                        <p className="text-gray-500 font-medium">No active access passes</p>
                        <p className="text-sm text-gray-400 mt-2">Purchase access to virtual experiences to see them here</p>
                        <Button onClick={handleWatchNow} className="mt-4 bg-purple-500 hover:bg-purple-600 rounded-xl">
                          Browse Virtual Experiences
                        </Button>
                      </div>
                    ) : (
                      <div className="divide-y divide-gray-50">
                        {virtualAccessData.accessItems.map((item) => (
                          <div key={item.id} className="p-6 flex items-center justify-between hover:bg-gray-50/50 transition-colors">
                            <div className="flex items-center gap-4">
                              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${
                                item.isExpired ? 'bg-gray-100' : 
                                item.cta === 'renew_highlight' ? 'bg-yellow-50' : 'bg-purple-50'
                              }`}>
                                <Video className={`w-7 h-7 ${
                                  item.isExpired ? 'text-gray-400' : 
                                  item.cta === 'renew_highlight' ? 'text-yellow-600' : 'text-purple-600'
                                }`} />
                              </div>
                              <div>
                                <p className="font-black text-gray-900">{item.experienceName}</p>
                                <div className="flex items-center gap-2 mt-1">
                                  {item.isExpired ? (
                                    <Badge className="bg-gray-100 text-gray-600 border-none font-bold text-[10px] uppercase">
                                      Expired
                                    </Badge>
                                  ) : item.cta === 'renew_highlight' ? (
                                    <Badge className="bg-yellow-100 text-yellow-700 border-none font-bold text-[10px] uppercase animate-pulse">
                                      {item.daysRemaining} days left
                                    </Badge>
                                  ) : (
                                    <Badge className="bg-green-50 text-green-600 border-none font-bold text-[10px] uppercase">
                                      {item.daysRemaining} days remaining
                                    </Badge>
                                  )}
                                </div>
                              </div>
                            </div>
                            <div className="flex items-center gap-3">
                              {item.cta === 'watch' && (
                                <Button 
                                  onClick={() => setLocation(`/virtual-experience/${item.experienceId}`)}
                                  className="bg-purple-500 hover:bg-purple-600 rounded-xl"
                                >
                                  <Video className="w-4 h-4 mr-2" /> Continue
                                </Button>
                              )}
                              {item.cta === 'renew_highlight' && (
                                <>
                                  <Button 
                                    onClick={() => setLocation(`/virtual-experience/${item.experienceId}`)}
                                    variant="outline"
                                    className="rounded-xl"
                                  >
                                    <Video className="w-4 h-4 mr-2" /> Watch
                                  </Button>
                                  <Button 
                                    onClick={() => setLocation(`/virtual-experience/${item.experienceId}`)}
                                    className="bg-yellow-500 hover:bg-yellow-600 rounded-xl"
                                  >
                                    Renew Access
                                  </Button>
                                </>
                              )}
                              {item.cta === 'renew' && (
                                <Button 
                                  onClick={() => setLocation(`/virtual-experience/${item.experienceId}`)}
                                  className="bg-orange-500 hover:bg-orange-600 rounded-xl"
                                >
                                  <RefreshCw className="w-4 h-4 mr-2" /> Renew Now
                                </Button>
                              )}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "settings" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h2 className="text-2xl font-black text-gray-900">Settings</h2>
                  <p className="text-gray-500 font-medium">Manage your account preferences</p>
                </div>

                <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8" data-testid="card-profile-picture">
                  <h3 className="text-lg font-black mb-6">Profile Picture</h3>
                  <div className="flex items-center gap-6">
                    <div className="relative">
                      <Avatar className="w-24 h-24 border-4 border-white shadow-lg" data-testid="avatar-profile">
                        <AvatarImage src={userData?.user?.profileImageUrl} alt="Profile" />
                        <AvatarFallback className="bg-orange-100 text-orange-600 text-2xl font-bold">
                          {userData?.user?.firstName?.[0] || userData?.user?.email?.[0]?.toUpperCase() || <User className="w-10 h-10" />}
                        </AvatarFallback>
                      </Avatar>
                      <label className="absolute bottom-0 right-0 w-8 h-8 bg-orange-500 rounded-full flex items-center justify-center cursor-pointer hover:bg-orange-600 transition-colors shadow-md" data-testid="button-upload-profile-picture">
                        <input 
                          type="file" 
                          accept="image/jpeg,image/png,image/webp,image/gif" 
                          onChange={handleProfilePictureUpload} 
                          className="hidden" 
                          data-testid="input-profile-picture"
                        />
                        {uploadingProfilePic ? (
                          <Loader2 className="w-4 h-4 text-white animate-spin" />
                        ) : (
                          <Camera className="w-4 h-4 text-white" />
                        )}
                      </label>
                    </div>
                    <div>
                      <p className="font-bold text-gray-900" data-testid="text-user-name">{userData?.user?.firstName} {userData?.user?.lastName}</p>
                      <p className="text-sm text-gray-500" data-testid="text-user-email">{userData?.user?.email}</p>
                      <p className="text-xs text-gray-400 mt-1">Click the camera icon to update your photo</p>
                    </div>
                  </div>
                </Card>

                <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8" data-testid="card-quick-actions">
                  <h3 className="text-lg font-black mb-6">Quick Actions</h3>
                  <div className="space-y-3">
                    {[
                      { label: "Contact Support", icon: MessageSquare, testId: "button-contact-support" },
                      { label: "Payment Methods", icon: CreditCard, testId: "button-payment-methods" },
                      { label: "Security Settings", icon: ShieldCheck, testId: "button-security-settings" },
                      { label: "Notification Preferences", icon: Calendar, testId: "button-notification-preferences" }
                    ].map((action, i) => (
                      <Button 
                        key={i} 
                        variant="outline" 
                        onClick={() => toast({ title: action.label, description: `Opening ${action.label}...` })}
                        className="w-full h-14 justify-between rounded-xl border-gray-100 font-bold text-gray-600 hover:bg-gray-50"
                        data-testid={action.testId}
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
