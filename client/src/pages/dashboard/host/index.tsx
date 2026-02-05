"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { useToast } from "@/hooks/use-toast"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import {
  Sparkles,
  DollarSign,
  Upload,
  Eye,
  Users,
  TrendingUp,
  Radio,
  Play,
  Calendar,
  Clock,
  Bell,
  CheckCircle2,
  Plus,
  BarChart3,
  Share2,
  Download,
  ChevronRight,
  Video,
  Star,
  MessageSquare,
  Wallet,
  ArrowUpRight,
  CreditCard,
  LogOut,
  User,
  FileText,
  Shield,
  AlertCircle,
  Lock,
  Mail,
  Phone,
  MapPin,
  Loader2,
  Gem,
  Check,
  Wifi,
  StopCircle
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import { apiRequest } from "@/lib/queryClient"
import { Skeleton } from "@/components/ui/skeleton"
import { PaymentMethodSelector, PaymentMethod } from "@/components/payment/PaymentMethodSelector"

interface HostPromotion {
  id: string;
  experienceId: string;
  promotionType: string;
  planName: string;
  amount: number;
  status: string;
  isActive: boolean;
  isExpired: boolean;
  daysRemaining: number;
  viewsGained: number;
  bookingsGained: number;
  estimatedRevenue: number;
  roi: number;
}

interface PromotionSummary {
  activeCount: number;
  totalSpent: number;
  totalViews: number;
  totalBookings: number;
  averageROI: number;
}

export default function HostDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast();
  const [showLiveStreamDialog, setShowLiveStreamDialog] = useState(false);
  const [selectedLiveExperience, setSelectedLiveExperience] = useState<any>(null);

  const handleUploadContent = () => {
    toast({
      title: "Upload Content",
      description: "Opening file picker...",
    });
  };

  const queryClient = useQueryClient();
  const [showAddExperience, setShowAddExperience] = useState(false);
  const [showPromotionDialog, setShowPromotionDialog] = useState(false);
  const [selectedPromotionPlan, setSelectedPromotionPlan] = useState<string | null>(null);
  
  const { data: hostExperiences = [], isLoading: experiencesLoading, refetch: refetchExperiences } = useQuery<any[]>({
    queryKey: ['/api/host/experiences'],
    refetchInterval: 10000,
  });

  // Fetch host promotions with ROI data
  const { data: promotionsData, isLoading: promotionsLoading } = useQuery<{ promotions: HostPromotion[], summary: PromotionSummary }>({
    queryKey: ['/api/host/promotions'],
  });

  // Create promotion mutation
  const createPromotionMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/host/promotions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data),
        credentials: 'include'
      });
      if (!res.ok) throw new Error('Failed to create promotion');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/host/promotions'] });
      setShowPromotionDialog(false);
      setSelectedPromotionPlan(null);
      toast({ title: "Promotion Created", description: "Your promotion has been created and is pending payment." });
    },
    onError: (error: any) => {
      toast({ title: "Failed", description: error.message, variant: "destructive" });
    }
  });

  // Go live mutation
  const goLiveMutation = useMutation({
    mutationFn: async ({ id, streamUrl }: { id: string; streamUrl?: string }) => {
      const res = await fetch(`/api/host/experiences/${id}/go-live`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ streamUrl }),
        credentials: 'include'
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Failed to go live');
      }
      return res.json();
    },
    onSuccess: (data) => {
      refetchExperiences();
      setShowLiveStreamDialog(false);
      setSelectedLiveExperience(null);
      toast({ title: "You're Live!", description: data.message || "Your experience is now streaming live." });
    },
    onError: (error: any) => {
      toast({ title: "Failed to Go Live", description: error.message, variant: "destructive" });
    }
  });

  // End stream mutation
  const endStreamMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/host/experiences/${id}/end-stream`, {
        method: 'POST',
        credentials: 'include'
      });
      if (!res.ok) throw new Error('Failed to end stream');
      return res.json();
    },
    onSuccess: () => {
      refetchExperiences();
      toast({ title: "Stream Ended", description: "Your live stream has been ended." });
    }
  });

  const addExperienceMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to submit experience');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/host/experiences'] });
      setShowAddExperience(false);
      toast({ title: "Submitted", description: "Experience sent for admin verification" });
    }
  });

  const handleExport = () => {
    toast({
      title: "Exporting Data",
      description: "Your payout history is being exported...",
    });
  };

  const earnings = { 
    total: 147800, 
    monthly: 45000, 
    pending: 12500,
    lastPayout: 32500,
    change: "+18%" 
  }
  
  const activities = [
    { title: "Live Safari Drive", type: "live", viewers: 234, earnings: 4500, status: "Active", date: "Today" },
    { title: "Mount Kenya Sunrise", type: "video", views: 1520, earnings: 12200, status: "Published", date: "2 days ago" },
    { title: "Diani Beach Walk", type: "video", views: 890, earnings: 7800, status: "Published", date: "5 days ago" },
  ]

  const payoutHistory = [
    { id: "PO-001", date: "Jan 5, 2026", amount: 32500, method: "M-Pesa", status: "Completed" },
    { id: "PO-002", date: "Dec 20, 2025", amount: 28000, method: "M-Pesa", status: "Completed" },
    { id: "PO-003", date: "Dec 5, 2025", amount: 35200, method: "Bank", status: "Completed" },
    { id: "PO-004", date: "Nov 20, 2025", amount: 22800, method: "M-Pesa", status: "Completed" },
  ]

  const experiencePayouts = [
    { experience: "Maasai Village Tour", bookings: 12, revenue: 24000, commission: 4800, netPayout: 19200, status: "Paid" },
    { experience: "Nairobi Food Tour", bookings: 8, revenue: 16000, commission: 3200, netPayout: 12800, status: "Paid" },
    { experience: "Safari Cooking Class", bookings: 5, revenue: 12500, commission: 2500, netPayout: 10000, status: "Pending" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />
      <div className="pt-32 pb-16 px-6 relative z-10">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
          <aside className="w-full lg:w-64 space-y-2">
            {[
              { id: "overview", label: "Overview", icon: TrendingUp },
              { id: "content", label: "My Content", icon: Video },
              { id: "experiences", label: "Experiences", icon: Star },
              { id: "placements", label: "Paid Placements", icon: Gem },
              { id: "payouts", label: "Payouts", icon: Wallet },
              { id: "profile", label: "Profile & Documents", icon: User },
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
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold text-[#ff7e29]">Host Command Center</h1>
                    <p className="text-gray-500">Manage your virtual empire</p>
                  </div>
                  <div className="flex gap-3">
                    <Dialog open={showAddExperience} onOpenChange={setShowAddExperience}>
                      <DialogTrigger asChild>
                        <Button className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl shadow-lg shadow-[#ff7e29]/20 font-bold">
                          <Plus className="w-4 h-4 mr-2" /> Publish Experience
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-2xl">
                        <DialogHeader>
                          <DialogTitle>Publish New Experience</DialogTitle>
                          <DialogDescription>Your experience will be submitted to the admin for verification before going live.</DialogDescription>
                        </DialogHeader>
                        <form onSubmit={(e) => {
                          e.preventDefault();
                          const formData = new FormData(e.currentTarget);
                          addExperienceMutation.mutate(Object.fromEntries(formData));
                        }} className="space-y-4 py-4">
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Title</Label>
                              <Input name="title" placeholder="e.g. Maasai Mara Walking Safari" required />
                            </div>
                            <div className="space-y-2">
                              <Label>Location</Label>
                              <Input name="location" placeholder="e.g. Narok, Kenya" required />
                            </div>
                          </div>
                          <div className="grid grid-cols-2 gap-4">
                            <div className="space-y-2">
                              <Label>Price (KES)</Label>
                              <Input name="priceUsd" type="number" placeholder="5000" required />
                            </div>
                            <div className="space-y-2">
                              <Label>Duration</Label>
                              <Input name="duration" placeholder="e.g. 4 hours" required />
                            </div>
                          </div>
                          <div className="space-y-2">
                            <Label>Description</Label>
                            <Textarea name="description" placeholder="Tell guests what to expect..." className="h-32" required />
                          </div>
                          <div className="space-y-2">
                            <Label>Experience Images</Label>
                            <div className="grid grid-cols-3 gap-2">
                              <div className="aspect-square rounded-xl border-2 border-dashed border-gray-200 flex flex-col items-center justify-center cursor-pointer hover:border-[#ff7e29] hover:bg-orange-50 transition-all group">
                                <Upload className="w-5 h-5 text-gray-400 group-hover:text-[#ff7e29] mb-1" />
                                <span className="text-[10px] font-bold text-gray-400 group-hover:text-[#ff7e29]">Upload</span>
                              </div>
                              {[1, 2].map((i) => (
                                <div key={i} className="aspect-square rounded-xl bg-gray-100 animate-pulse border-2 border-transparent" />
                              ))}
                            </div>
                            <p className="text-[10px] text-gray-400 font-medium">Add up to 5 high-quality photos of your experience.</p>
                          </div>
                          <div className="space-y-2">
                            <Label>Thumbnail Image URL (Optional)</Label>
                            <Input name="thumbnailUrl" placeholder="https://..." />
                          </div>
                          <div className="bg-purple-50 p-4 rounded-xl border border-purple-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Video className="w-5 h-5 text-purple-600" />
                              <div>
                                <p className="text-sm font-bold text-purple-900">Virtual Experience</p>
                                <p className="text-xs text-purple-600">This is a live-streamable virtual experience</p>
                              </div>
                            </div>
                            <input type="checkbox" name="isVirtual" value="true" className="w-5 h-5 rounded accent-purple-600" />
                          </div>
                          <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center justify-between">
                            <div className="flex items-center gap-3">
                              <Sparkles className="w-5 h-5 text-blue-600" />
                              <div>
                                <p className="text-sm font-bold text-blue-900">Promote this experience</p>
                                <p className="text-xs text-blue-600">Appear at the top of search results</p>
                              </div>
                            </div>
                            <Badge className="bg-blue-600 text-white cursor-pointer hover:bg-blue-700">Add $10</Badge>
                          </div>
                          <Button type="submit" className="w-full bg-[#ff7e29] h-12 rounded-xl" disabled={addExperienceMutation.isPending}>
                            {addExperienceMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                            Submit for Verification
                          </Button>
                        </form>
                      </DialogContent>
                    </Dialog>
                    <Dialog open={showLiveStreamDialog} onOpenChange={setShowLiveStreamDialog}>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="border-[#ff7e29] text-[#ff7e29] rounded-xl font-bold" data-testid="button-start-live">
                          <Radio className="w-4 h-4 mr-2" /> Start Live Stream
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-lg">
                        <DialogHeader>
                          <DialogTitle>Start Live Stream</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4 py-4">
                          <p className="text-sm text-gray-600">Select an approved experience to go live with:</p>
                          {hostExperiences.filter((e: any) => e.status === 'approved' && !e.isLive).length === 0 ? (
                            <div className="text-center py-6">
                              <Radio className="w-12 h-12 mx-auto text-gray-300 mb-3" />
                              <p className="text-gray-500 font-medium">No approved experiences available</p>
                              <p className="text-sm text-gray-400">Submit an experience for approval first</p>
                            </div>
                          ) : (
                            <div className="space-y-2 max-h-64 overflow-y-auto">
                              {hostExperiences.filter((e: any) => e.status === 'approved' && !e.isLive).map((exp: any) => (
                                <div 
                                  key={exp.id} 
                                  className={`p-4 rounded-xl border-2 cursor-pointer transition-all ${selectedLiveExperience?.id === exp.id ? 'border-[#ff7e29] bg-orange-50' : 'border-gray-200 hover:border-[#ff7e29]/50'}`}
                                  onClick={() => setSelectedLiveExperience(exp)}
                                  data-testid={`select-experience-${exp.id}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                                      {exp.thumbnailUrl ? (
                                        <img src={exp.thumbnailUrl} alt={exp.title} className="w-full h-full object-cover rounded-lg" />
                                      ) : (
                                        <Video className="w-6 h-6 text-gray-400" />
                                      )}
                                    </div>
                                    <div className="flex-1">
                                      <p className="font-bold text-gray-900">{exp.title}</p>
                                      <p className="text-sm text-gray-500">{exp.location}</p>
                                    </div>
                                    {selectedLiveExperience?.id === exp.id && (
                                      <CheckCircle2 className="w-5 h-5 text-[#ff7e29]" />
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          )}
                          {selectedLiveExperience && (
                            <Button 
                              onClick={() => goLiveMutation.mutate({ id: selectedLiveExperience.id })}
                              className="w-full bg-red-500 hover:bg-red-600 text-white font-bold rounded-xl h-12"
                              disabled={goLiveMutation.isPending}
                              data-testid="button-confirm-go-live"
                            >
                              {goLiveMutation.isPending ? (
                                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Going Live...</>
                              ) : (
                                <><Wifi className="w-4 h-4 mr-2" /> Go Live Now</>
                              )}
                            </Button>
                          )}
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                </div>

                {/* Currently Live Experiences */}
                {hostExperiences.some((e: any) => e.isLive) && (
                  <Card className="border-2 border-red-200 bg-red-50/30 rounded-2xl">
                    <CardHeader className="pb-2">
                      <div className="flex items-center gap-2">
                        <span className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
                        <CardTitle className="text-lg font-black text-red-700">Your Live Streams</CardTitle>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      {hostExperiences.filter((e: any) => e.isLive).map((exp: any) => (
                        <div key={exp.id} className="flex items-center justify-between p-4 bg-white rounded-xl shadow-sm">
                          <div className="flex items-center gap-3">
                            <Badge className="bg-red-500 text-white border-none animate-pulse">LIVE</Badge>
                            <div>
                              <p className="font-bold text-gray-900">{exp.title}</p>
                              <p className="text-sm text-gray-500">{exp.viewerCount || 0} viewers</p>
                            </div>
                          </div>
                          <Button 
                            onClick={() => endStreamMutation.mutate(exp.id)}
                            variant="destructive"
                            className="rounded-xl"
                            disabled={endStreamMutation.isPending}
                            data-testid={`button-end-stream-${exp.id}`}
                          >
                            <StopCircle className="w-4 h-4 mr-2" /> End Stream
                          </Button>
                        </div>
                      ))}
                    </CardContent>
                  </Card>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-br from-[#ff7e29] to-[#ff9548] text-white">
                    <CardContent className="p-6">
                      <div className="flex justify-between items-start mb-2">
                        <p className="text-sm opacity-80 font-medium">Total Earnings</p>
                        <Badge className="bg-white/20 text-white">{earnings.change}</Badge>
                      </div>
                      <p className="text-3xl font-black">KES {earnings.total.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Monthly Earnings</p>
                      <p className="text-3xl font-black text-gray-900">KES {earnings.monthly.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Pending Payout</p>
                      <p className="text-3xl font-black text-green-600">KES {earnings.pending.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-1">Total Followers</p>
                      <p className="text-3xl font-bold">1,245</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-bold">Recent Content</CardTitle>
                    <Button onClick={() => setActiveTab("content")} variant="ghost" className="text-[#ff7e29] font-bold">View All</Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="divide-y divide-gray-100">
                      {activities.map((item, i) => (
                        <div key={i} className="p-6 flex items-center justify-between hover:bg-gray-50 transition-colors">
                          <div className="flex items-center gap-4">
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.type === 'live' ? 'bg-red-50 text-red-500' : 'bg-blue-50 text-blue-500'}`}>
                              {item.type === 'live' ? <Radio className="w-7 h-7" /> : <Play className="w-7 h-7" />}
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-900">{item.title}</h4>
                              <p className="text-xs text-gray-500">
                                {item.type === 'live' ? `${item.viewers} viewers` : `${item.views} views`} • {item.date}
                              </p>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="font-black text-[#ff7e29] text-lg mb-1">KES {item.earnings.toLocaleString()}</p>
                            <Badge className={`${item.status === 'Active' ? 'bg-green-50 text-green-600' : 'bg-blue-50 text-blue-600'} border-none font-bold text-[10px]`}>
                              {item.status}
                            </Badge>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <div className="grid md:grid-cols-2 gap-8">
                  <Card className="border-none shadow-sm rounded-2xl bg-[#ff7e29] text-white overflow-hidden relative">
                    <CardContent className="p-8 relative z-10">
                      <BarChart3 className="w-12 h-12 mb-4 opacity-50" />
                      <h3 className="text-xl font-bold mb-2">Referral Program</h3>
                      <p className="text-sm opacity-90 mb-6">Earn 20% commission for every client that books a Jambo Xpress transfer through your link.</p>
                      <Button onClick={() => { navigator.clipboard.writeText("https://jamboxpress.com/ref/HOST123"); toast({ title: "Link Copied!", description: "Referral link copied to clipboard" }); }} className="w-full bg-white text-[#ff7e29] font-bold hover:bg-white/90 rounded-xl">Get Referral Link</Button>
                    </CardContent>
                  </Card>

                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardHeader><CardTitle className="text-lg font-bold">Schedule Stream</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                      <div className="grid grid-cols-2 gap-3">
                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Date</Label>
                          <Input type="date" className="h-12 rounded-xl" />
                        </div>
                        <div className="space-y-2">
                          <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Time</Label>
                          <Input type="time" className="h-12 rounded-xl" />
                        </div>
                      </div>
                      <Button onClick={() => toast({ title: "Event Scheduled", description: "Your live stream has been scheduled" })} className="w-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 h-12 font-bold rounded-xl">Schedule New Event</Button>
                    </CardContent>
                  </Card>
                </div>
              </motion.div>
            )}

            {activeTab === "placements" && (
              <PlacementsTab />
            )}

            {activeTab === "payouts" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">Payouts</h1>
                    <p className="text-gray-500">Track your earnings and withdrawals</p>
                  </div>
                  <Button onClick={() => toast({ title: "Payout Requested", description: "Your payout request has been submitted for processing" })} className="bg-green-600 hover:bg-green-700 text-white font-bold rounded-xl">
                    <Wallet className="w-4 h-4 mr-2" /> Request Payout
                  </Button>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-br from-green-500 to-green-600 text-white">
                    <CardContent className="p-6">
                      <p className="text-sm opacity-80 mb-2">Available for Payout</p>
                      <p className="text-3xl font-black">KES {earnings.pending.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-2">Last Payout</p>
                      <p className="text-3xl font-black text-gray-900">KES {earnings.lastPayout.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-6">
                      <p className="text-sm text-gray-500 mb-2">Total All-Time</p>
                      <p className="text-3xl font-black text-gray-900">KES {earnings.total.toLocaleString()}</p>
                    </CardContent>
                  </Card>
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardHeader className="flex flex-row items-center justify-between">
                    <CardTitle className="text-lg font-bold">Payout History</CardTitle>
                    <Button onClick={handleExport} variant="outline" className="rounded-xl font-bold">
                      <Download className="w-4 h-4 mr-2" /> Export
                    </Button>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-100">
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">ID</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Date</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Amount</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Method</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {payoutHistory.map((payout, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 font-bold text-gray-500">{payout.id}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">{payout.date}</td>
                              <td className="px-6 py-4 font-black text-gray-900">KES {payout.amount.toLocaleString()}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">{payout.method}</td>
                              <td className="px-6 py-4">
                                <Badge className="bg-green-50 text-green-600 border-none font-bold">{payout.status}</Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "experiences" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">Physical Experiences</h1>
                    <p className="text-gray-500">Manage your real-world hosted activities</p>
                  </div>
                  <Dialog open={showAddExperience} onOpenChange={setShowAddExperience}>
                    <DialogTrigger asChild>
                      <Button className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl shadow-lg font-bold">
                        <Plus className="w-4 h-4 mr-2" /> Add Experience
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-2xl">
                      <DialogHeader>
                        <DialogTitle>Add New Physical Experience</DialogTitle>
                        <DialogDescription>Submit your experience for admin verification. Once approved, it will be visible on the platform.</DialogDescription>
                      </DialogHeader>
                      <form onSubmit={(e) => {
                        e.preventDefault();
                        const formData = new FormData(e.currentTarget);
                        addExperienceMutation.mutate(Object.fromEntries(formData));
                      }} className="space-y-4 py-4">
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Title</Label>
                            <Input name="title" placeholder="e.g. Maasai Mara Walking Safari" required />
                          </div>
                          <div className="space-y-2">
                            <Label>Location</Label>
                            <Input name="location" placeholder="e.g. Narok, Kenya" required />
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label>Price (KES)</Label>
                            <Input name="priceUsd" type="number" placeholder="5000" required />
                          </div>
                          <div className="space-y-2">
                            <Label>Duration</Label>
                            <Input name="duration" placeholder="e.g. 4 hours" required />
                          </div>
                        </div>
                        <div className="space-y-2">
                          <Label>Description</Label>
                          <Textarea name="description" placeholder="Tell guests what to expect..." className="h-32" required />
                        </div>
                        <div className="space-y-2">
                          <Label>Thumbnail Image URL</Label>
                          <Input name="thumbnailUrl" placeholder="https://..." />
                        </div>
                        <div className="bg-blue-50 p-4 rounded-xl border border-blue-100 flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <Sparkles className="w-5 h-5 text-blue-600" />
                            <div>
                              <p className="text-sm font-bold text-blue-900">Promote this experience</p>
                              <p className="text-xs text-blue-600">Appear at the top of search results</p>
                            </div>
                          </div>
                          <Badge className="bg-blue-600 text-white cursor-pointer hover:bg-blue-700">Add $10</Badge>
                        </div>
                        <Button type="submit" className="w-full bg-[#ff7e29] h-12 rounded-xl" disabled={addExperienceMutation.isPending}>
                          {addExperienceMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                          Submit for Verification
                        </Button>
                      </form>
                    </DialogContent>
                  </Dialog>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {experiencesLoading ? (
                    <div className="col-span-full flex justify-center py-12">
                      <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
                    </div>
                  ) : hostExperiences.length === 0 ? (
                    <Card className="col-span-full border-none shadow-sm rounded-2xl p-12 text-center">
                      <MapPin className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                      <h3 className="font-bold text-gray-900 mb-2">No experiences yet</h3>
                      <p className="text-sm text-gray-500 mb-6">Create your first experience and start earning</p>
                      <Button onClick={() => setShowAddExperience(true)} className="bg-[#ff7e29] rounded-xl">
                        <Plus className="w-4 h-4 mr-2" /> Add Experience
                      </Button>
                    </Card>
                  ) : (
                    hostExperiences.map((exp: any) => (
                      <Card key={exp.id} className={`border-none shadow-sm rounded-2xl overflow-hidden ${exp.status === 'pending' ? 'opacity-80' : ''}`}>
                        <div 
                          className="aspect-video bg-gray-100 bg-cover bg-center relative"
                          style={{ backgroundImage: exp.thumbnailUrl ? `url(${exp.thumbnailUrl})` : undefined }}
                        >
                          {!exp.thumbnailUrl && (
                            <div className="absolute inset-0 flex items-center justify-center text-gray-400">
                              <MapPin className="w-12 h-12" />
                            </div>
                          )}
                          <div className="absolute top-3 right-3">
                            <Badge className={
                              exp.status === 'approved' ? 'bg-green-500 text-white border-none' :
                              exp.status === 'rejected' ? 'bg-red-500 text-white border-none' :
                              'bg-yellow-500 text-white border-none'
                            }>
                              {exp.status === 'approved' ? 'Live' : exp.status === 'rejected' ? 'Rejected' : 'Pending'}
                            </Badge>
                          </div>
                        </div>
                        <CardContent className="p-6">
                          <div className="flex justify-between items-start mb-2">
                            <h3 className="font-bold text-gray-900">{exp.title}</h3>
                          </div>
                          <p className="text-sm text-gray-500 mb-3">{exp.location}</p>
                          <div className="flex items-center justify-between">
                            <span className="font-bold text-[#ff7e29]">KES {exp.priceUsd?.toLocaleString()}</span>
                            <span className="text-xs text-gray-400">{exp.duration}</span>
                          </div>
                          {exp.status === 'pending' && (
                            <p className="text-xs text-yellow-600 mt-3 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> Awaiting admin approval
                            </p>
                          )}
                          {exp.status === 'rejected' && (
                            <p className="text-xs text-red-600 mt-3 flex items-center gap-1">
                              <AlertCircle className="w-3 h-3" /> Not approved - contact support
                            </p>
                          )}
                        </CardContent>
                      </Card>
                    ))
                  )}
                </div>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Promotion & ROI</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-6">
                    {promotionsLoading ? (
                      <div className="space-y-4">
                        <Skeleton className="h-32 w-full rounded-2xl" />
                        <Skeleton className="h-32 w-full rounded-2xl" />
                      </div>
                    ) : (
                      <>
                        {/* ROI Summary */}
                        {promotionsData?.summary && (
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-gray-50">
                            <div className="text-center">
                              <p className="text-2xl font-black text-gray-900">{promotionsData.summary.activeCount}</p>
                              <p className="text-xs text-gray-500 font-medium">Active Promos</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-black text-gray-900">{promotionsData.summary.totalViews.toLocaleString()}</p>
                              <p className="text-xs text-gray-500 font-medium">Total Views</p>
                            </div>
                            <div className="text-center">
                              <p className="text-2xl font-black text-gray-900">{promotionsData.summary.totalBookings}</p>
                              <p className="text-xs text-gray-500 font-medium">Bookings Gained</p>
                            </div>
                            <div className="text-center">
                              <p className={`text-2xl font-black ${promotionsData.summary.averageROI >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                {promotionsData.summary.averageROI > 0 ? '+' : ''}{promotionsData.summary.averageROI}%
                              </p>
                              <p className="text-xs text-gray-500 font-medium">Avg ROI</p>
                            </div>
                          </div>
                        )}

                        <div className="grid md:grid-cols-2 gap-6">
                          {/* Active Promotions */}
                          {promotionsData?.promotions?.filter(p => p.isActive).map((promo) => (
                            <div key={promo.id} className="p-6 rounded-2xl border-2 border-green-200 bg-green-50/50">
                              <div className="flex justify-between items-start mb-4">
                                <div className="w-12 h-12 rounded-xl bg-green-500 text-white flex items-center justify-center">
                                  <TrendingUp className="w-6 h-6" />
                                </div>
                                <Badge className="bg-green-500 text-white">Active - {promo.daysRemaining}d left</Badge>
                              </div>
                              <h4 className="font-bold text-lg mb-1 text-gray-900">{promo.planName || 'Premium Boost'}</h4>
                              <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                                <span><Eye className="w-4 h-4 inline mr-1" />{promo.viewsGained} views</span>
                                <span><Users className="w-4 h-4 inline mr-1" />{promo.bookingsGained} bookings</span>
                                <span className={`font-bold ${promo.roi >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                  ROI: {promo.roi > 0 ? '+' : ''}{promo.roi}%
                                </span>
                              </div>
                              <Button variant="outline" className="w-full border-green-500 text-green-600 hover:bg-green-100 rounded-xl font-bold">View Details</Button>
                            </div>
                          ))}

                          {/* New Promotion CTA */}
                          <div className="p-6 rounded-2xl border-2 border-[#ff7e29] bg-orange-50/50">
                            <div className="flex justify-between items-start mb-4">
                              <div className="w-12 h-12 rounded-xl bg-[#ff7e29] text-white flex items-center justify-center">
                                <Sparkles className="w-6 h-6" />
                              </div>
                              {promotionsData?.summary?.activeCount === 0 && (
                                <Badge variant="outline" className="border-[#ff7e29] text-[#ff7e29]">Start Promoting</Badge>
                              )}
                            </div>
                            <h4 className="font-bold text-lg mb-1 text-gray-900">Boost Your Reach</h4>
                            <p className="text-sm text-gray-600 mb-6">Get featured at the top of search results and increase your bookings.</p>
                            <Button onClick={() => setShowPromotionDialog(true)} className="w-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl font-bold" data-testid="button-create-promotion">Create Promotion</Button>
                          </div>
                        </div>
                      </>
                    )}
                  </CardContent>
                </Card>

                <Card className="border-none shadow-sm rounded-2xl">
                  <CardHeader>
                    <CardTitle className="text-lg font-bold">Experience Payout Tracker</CardTitle>
                  </CardHeader>
                  <CardContent className="p-0">
                    <div className="overflow-x-auto">
                      <table className="w-full">
                        <thead>
                          <tr className="border-b border-gray-100 bg-gray-50/50">
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Experience</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Bookings</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Revenue</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Commission (20%)</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Your Payout</th>
                            <th className="px-6 py-4 text-left text-xs font-black text-gray-400 uppercase tracking-widest">Status</th>
                          </tr>
                        </thead>
                        <tbody className="divide-y divide-gray-50">
                          {experiencePayouts.map((exp, i) => (
                            <tr key={i} className="hover:bg-gray-50 transition-colors">
                              <td className="px-6 py-4 font-bold text-gray-900">{exp.experience}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">{exp.bookings}</td>
                              <td className="px-6 py-4 font-bold text-gray-700">KES {exp.revenue.toLocaleString()}</td>
                              <td className="px-6 py-4 font-bold text-red-500">-KES {exp.commission.toLocaleString()}</td>
                              <td className="px-6 py-4 font-black text-green-600">KES {exp.netPayout.toLocaleString()}</td>
                              <td className="px-6 py-4">
                                <Badge className={`${exp.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'} border-none font-bold`}>
                                  {exp.status}
                                </Badge>
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </CardContent>
                </Card>

                <Card className="border-2 border-green-200 bg-green-50/30 rounded-2xl">
                  <CardContent className="p-6 flex items-start gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center shrink-0">
                      <CheckCircle2 className="w-6 h-6 text-green-600" />
                    </div>
                    <div>
                      <h3 className="font-bold text-lg text-green-800 mb-1">Payout Schedule</h3>
                      <p className="text-sm text-green-700">Experience payouts are processed every 15th and 30th of the month. Minimum payout threshold is KES 5,000.</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            )}

            {activeTab === "content" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
                  <div>
                    <h1 className="text-3xl font-bold">My Content</h1>
                    <p className="text-gray-500">Manage your experiences and live streams</p>
                  </div>
                  <div className="flex gap-3">
                    <Button onClick={() => setShowAddExperience(true)} className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl font-bold">
                      <Plus className="w-4 h-4 mr-2" /> Add Experience
                    </Button>
                    <Button onClick={() => setShowLiveStreamDialog(true)} variant="outline" className="border-red-500 text-red-500 rounded-xl font-bold">
                      <Radio className="w-4 h-4 mr-2" /> Go Live
                    </Button>
                  </div>
                </div>

                {experiencesLoading ? (
                  <div className="text-center py-12">
                    <Loader2 className="w-8 h-8 animate-spin mx-auto text-[#ff7e29]" />
                  </div>
                ) : hostExperiences.length === 0 ? (
                  <Card className="border-none shadow-sm rounded-2xl">
                    <CardContent className="p-12 text-center">
                      <Video className="w-16 h-16 mx-auto mb-4 text-gray-300" />
                      <h3 className="text-xl font-bold text-gray-900 mb-2">No Experiences Yet</h3>
                      <p className="text-gray-500 mb-6">Create your first experience to start earning</p>
                      <Button onClick={() => setShowAddExperience(true)} className="bg-[#ff7e29] rounded-xl font-bold">
                        <Plus className="w-4 h-4 mr-2" /> Create Experience
                      </Button>
                    </CardContent>
                  </Card>
                ) : (
                  <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {hostExperiences.map((exp: any) => (
                      <Card key={exp.id} className={`border-none shadow-sm rounded-2xl overflow-hidden ${exp.isLive ? 'ring-2 ring-red-500' : ''}`}>
                        <div className="aspect-video bg-gray-100 flex items-center justify-center relative">
                          {exp.thumbnailUrl ? (
                            <img src={exp.thumbnailUrl} alt={exp.title} className="w-full h-full object-cover" />
                          ) : exp.isLive ? (
                            <Radio className="w-12 h-12 text-red-500 animate-pulse" />
                          ) : (
                            <Video className="w-12 h-12 text-gray-400" />
                          )}
                          {exp.isLive && (
                            <div className="absolute top-2 left-2 flex items-center gap-2">
                              <Badge className="bg-red-500 text-white border-none animate-pulse font-bold">
                                <Wifi className="w-3 h-3 mr-1" /> LIVE
                              </Badge>
                              <Badge className="bg-black/50 text-white border-none font-bold">
                                {exp.viewerCount || 0} viewers
                              </Badge>
                            </div>
                          )}
                          {exp.isVirtual && !exp.isLive && (
                            <Badge className="absolute top-2 left-2 bg-purple-500 text-white border-none font-bold">
                              Virtual
                            </Badge>
                          )}
                        </div>
                        <CardContent className="p-4">
                          <h3 className="font-bold text-gray-900 mb-1">{exp.title}</h3>
                          <p className="text-xs text-gray-500 mb-3">{exp.location}</p>
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                              <Badge className={`${
                                exp.status === 'approved' ? 'bg-green-50 text-green-600' : 
                                exp.status === 'pending' ? 'bg-yellow-50 text-yellow-600' : 
                                'bg-red-50 text-red-600'
                              } border-none font-bold text-[10px]`}>
                                {exp.status}
                              </Badge>
                              {exp.priceUsd > 0 && (
                                <span className="text-sm font-bold text-[#ff7e29]">KES {exp.priceUsd.toLocaleString()}</span>
                              )}
                            </div>
                            {exp.status === 'approved' && (
                              exp.isLive ? (
                                <Button 
                                  size="sm" 
                                  variant="destructive" 
                                  className="rounded-xl"
                                  onClick={() => endStreamMutation.mutate(exp.id)}
                                  disabled={endStreamMutation.isPending}
                                >
                                  <StopCircle className="w-3 h-3 mr-1" /> End
                                </Button>
                              ) : (
                                <Button 
                                  size="sm" 
                                  className="bg-red-500 hover:bg-red-600 text-white rounded-xl"
                                  onClick={() => {
                                    setSelectedLiveExperience(exp);
                                    goLiveMutation.mutate({ id: exp.id });
                                  }}
                                  disabled={goLiveMutation.isPending}
                                >
                                  <Radio className="w-3 h-3 mr-1" /> Go Live
                                </Button>
                              )
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === "profile" && <HostProfileTab toast={toast} />}

            {activeTab === "referrals" && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
                <div>
                  <h1 className="text-3xl font-bold">Referral Program</h1>
                  <p className="text-gray-500">Earn money by referring clients</p>
                </div>
                <Card className="border-none shadow-sm rounded-2xl">
                  <CardContent className="p-8 text-center">
                    <Share2 className="w-16 h-16 mx-auto mb-4 text-[#ff7e29]" />
                    <h3 className="text-2xl font-bold mb-2">Share Your Link</h3>
                    <p className="text-gray-500 mb-6">Earn 20% commission on every booking made through your referral link.</p>
                    <div className="bg-gray-100 rounded-xl p-4 inline-block mb-6">
                      <p className="text-sm font-bold text-gray-600">jamboxpress.com/ref/HOST2025</p>
                    </div>
                    <div className="flex gap-3 justify-center">
                      <Button onClick={() => { navigator.clipboard.writeText("https://jamboxpress.com/ref/HOST2025"); toast({ title: "Link Copied!", description: "Referral link copied to clipboard" }); }} className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold rounded-xl">
                        Copy Link
                      </Button>
                      <Button onClick={() => window.open("https://wa.me/?text=Book%20your%20transfers%20at%20jamboxpress.com/ref/HOST2025", "_blank")} variant="outline" className="font-bold rounded-xl border-[#ff7e29] text-[#ff7e29]">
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

interface HostProfile {
  id: string;
  userId: string;
  name: string;
  email: string | null;
  phone: string | null;
  bio: string | null;
  location: string | null;
  specialization: string | null;
  documentStatus: string;
  verified: boolean;
  status: string;
}

function HostProfileTab({ toast }: { toast: any }) {
  const queryClient = useQueryClient()
  const [profileData, setProfileData] = useState({
    name: '',
    bio: '',
    location: '',
    specialization: ''
  })
  const [contactRequest, setContactRequest] = useState({ field: '', value: '' })
  const [uploadingDoc, setUploadingDoc] = useState<string | null>(null)
  const [documents, setDocuments] = useState<{[key: string]: string}>({})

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
      setDocuments(prev => ({ ...prev, [docType]: data.url }));
      
      // Save document to backend
      await fetch('/api/host/documents', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ documentType: docType, documentUrl: data.url }),
        credentials: 'include'
      });
      
      queryClient.invalidateQueries({ queryKey: ['host-profile'] });
      toast({ title: "Document Uploaded", description: `${docType} uploaded successfully.` });
    } catch (error) {
      toast({ title: "Upload Failed", description: "Could not upload document. Please try again.", variant: "destructive" });
    } finally {
      setUploadingDoc(null);
    }
  };

  const { data, isLoading } = useQuery<{ exists: boolean; host: HostProfile | null }>({
    queryKey: ['host-profile'],
    queryFn: async () => {
      const res = await fetch('/api/host/profile');
      if (!res.ok) throw new Error('Failed to fetch profile');
      return res.json();
    }
  });

  const profileMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/host/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to save profile');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['host-profile'] });
      toast({ title: "Profile Updated", description: "Your profile has been saved." });
    }
  });

  const contactChangeMutation = useMutation({
    mutationFn: async (data: { fieldName: string; newValue: string }) => {
      const res = await fetch('/api/host/request-contact-change', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to submit request');
      return res.json();
    },
    onSuccess: () => {
      toast({ 
        title: "Request Submitted", 
        description: "Your contact change request has been sent to admin for approval." 
      });
      setContactRequest({ field: '', value: '' });
    }
  });

  const handleSaveProfile = () => {
    profileMutation.mutate(profileData);
  };

  const handleRequestContactChange = () => {
    if (!contactRequest.field || !contactRequest.value) return;
    contactChangeMutation.mutate({ fieldName: contactRequest.field, newValue: contactRequest.value });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  const host = data?.host;

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold">Profile & Documents</h1>
          <p className="text-gray-500">Manage your host profile and verification documents</p>
        </div>
        <Badge className={`${host?.verified ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'} font-bold`}>
          {host?.verified ? 'Verified Host' : host?.status === 'pending' ? 'Pending Verification' : 'Not Verified'}
        </Badge>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <User className="w-5 h-5 text-[#ff7e29]" /> Basic Information
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Full Name</Label>
              <Input 
                value={profileData.name || host?.name || ''}
                onChange={(e) => setProfileData(prev => ({ ...prev, name: e.target.value }))}
                placeholder="Your full name"
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Bio</Label>
              <Textarea 
                value={profileData.bio || host?.bio || ''}
                onChange={(e) => setProfileData(prev => ({ ...prev, bio: e.target.value }))}
                placeholder="Tell clients about yourself..."
                className="rounded-xl min-h-[100px]"
              />
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Location</Label>
                <Input 
                  value={profileData.location || host?.location || ''}
                  onChange={(e) => setProfileData(prev => ({ ...prev, location: e.target.value }))}
                  placeholder="e.g., Nairobi"
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label className="text-xs font-bold text-gray-400 uppercase tracking-widest">Specialization</Label>
                <Input 
                  value={profileData.specialization || host?.specialization || ''}
                  onChange={(e) => setProfileData(prev => ({ ...prev, specialization: e.target.value }))}
                  placeholder="e.g., Wildlife Tours"
                  className="h-12 rounded-xl"
                />
              </div>
            </div>
            <Button onClick={handleSaveProfile} className="w-full h-12 bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl font-bold">
              Save Profile
            </Button>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <Lock className="w-5 h-5 text-red-500" /> Restricted Contact Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="p-4 bg-amber-50 border border-amber-200 rounded-xl">
              <div className="flex items-start gap-3">
                <AlertCircle className="w-5 h-5 text-amber-600 mt-0.5" />
                <div>
                  <p className="font-bold text-amber-800 text-sm">Admin Approval Required</p>
                  <p className="text-xs text-amber-700 mt-1">Changes to contact details (email, phone) require admin approval before clients can see them.</p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Email</span>
                  </div>
                  <Badge variant="outline" className="text-[10px]">Protected</Badge>
                </div>
                <p className="font-bold text-gray-700">{host?.email || 'Not set'}</p>
              </div>

              <div className="p-4 bg-gray-50 rounded-xl">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-xs font-bold text-gray-400 uppercase tracking-widest">Phone</span>
                  </div>
                  <Badge variant="outline" className="text-[10px]">Protected</Badge>
                </div>
                <p className="font-bold text-gray-700">{host?.phone || 'Not set'}</p>
              </div>
            </div>

            <div className="border-t pt-4 mt-4">
              <p className="text-sm font-bold text-gray-700 mb-3">Request Contact Change</p>
              <div className="grid grid-cols-2 gap-3">
                <select 
                  className="h-10 px-3 rounded-xl border bg-white text-sm"
                  value={contactRequest.field}
                  onChange={(e) => setContactRequest(prev => ({ ...prev, field: e.target.value }))}
                >
                  <option value="">Select field</option>
                  <option value="email">Email</option>
                  <option value="phone">Phone</option>
                </select>
                <Input 
                  placeholder="New value"
                  className="h-10 rounded-xl"
                  value={contactRequest.value}
                  onChange={(e) => setContactRequest(prev => ({ ...prev, value: e.target.value }))}
                />
              </div>
              <Button 
                onClick={handleRequestContactChange}
                variant="outline" 
                className="w-full mt-3 h-10 rounded-xl font-bold border-amber-300 text-amber-700 hover:bg-amber-50"
                disabled={!contactRequest.field || !contactRequest.value}
              >
                Submit for Approval
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-2xl">
        <CardHeader>
          <CardTitle className="text-lg font-bold flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-500" /> Verification Documents
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-4">
            {[
              { name: "Profile Photo", key: "profile_photo", icon: User, required: true, accept: "image/*" },
              { name: "National ID / Passport", key: "national_id", icon: CreditCard, required: true, accept: "image/*,application/pdf" },
              { name: "Host Certificate", key: "host_certificate", icon: Shield, required: false, accept: "image/*,application/pdf" }
            ].map((doc, i) => (
              <div key={i} className="p-4 border-2 border-dashed border-gray-200 rounded-xl text-center hover:border-[#ff7e29] transition-colors">
                {documents[doc.key] ? (
                  <div className="space-y-2">
                    {doc.accept.includes('image') && doc.key === 'profile_photo' ? (
                      <img src={documents[doc.key]} alt={doc.name} className="w-16 h-16 mx-auto rounded-full object-cover" />
                    ) : (
                      <div className="w-16 h-16 mx-auto bg-green-100 rounded-full flex items-center justify-center">
                        <CheckCircle2 className="w-8 h-8 text-green-600" />
                      </div>
                    )}
                    <p className="font-bold text-sm text-green-700">{doc.name}</p>
                    <p className="text-xs text-green-600">Uploaded</p>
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
                      <span className="text-xs text-[#ff7e29] font-bold">Replace</span>
                    </label>
                  </div>
                ) : (
                  <label className="cursor-pointer block">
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
                      <Loader2 className="w-8 h-8 mx-auto mb-2 animate-spin text-[#ff7e29]" />
                    ) : (
                      <doc.icon className="w-8 h-8 mx-auto mb-2 text-gray-400" />
                    )}
                    <p className="font-bold text-sm text-gray-700">{doc.name}</p>
                    <p className="text-xs text-gray-400 mt-1">{doc.required ? 'Required' : 'Optional'}</p>
                    <span className="inline-flex items-center gap-1 mt-2 text-sm text-[#ff7e29] font-bold">
                      <Upload className="w-4 h-4" /> Upload
                    </span>
                  </label>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-blue-50 border border-blue-100 rounded-xl">
            <div className="flex items-start gap-3">
              <Shield className="w-5 h-5 text-blue-600 mt-0.5" />
              <div>
                <p className="font-bold text-blue-800 text-sm">Document Status: {host?.documentStatus || 'Pending'}</p>
                <p className="text-xs text-blue-700 mt-1">Upload all required documents for verification. Our team will review and approve within 24-48 hours.</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

interface PlacementTier {
  id: string;
  name: string;
  displayName: string;
  priceMonthly: number;
  priceWeekly: number | null;
  priceDaily: number | null;
  priority: number;
  maxListings: number;
  features: string[] | null;
  badgeColor: string;
  isActive: boolean;
}

interface PlacementPurchase {
  id: string;
  tierId: string;
  listingType: string;
  listingId: string | null;
  status: string;
  startDate: string | null;
  endDate: string | null;
  amountPaid: number;
  tier?: PlacementTier;
}

function PlacementsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTier, setSelectedTier] = useState<PlacementTier | null>(null);
  const [selectedDuration, setSelectedDuration] = useState<'daily' | 'weekly' | 'monthly'>('monthly');
  const [selectedListingType, setSelectedListingType] = useState<'experience' | 'safari'>('experience');
  const [showPaymentDialog, setShowPaymentDialog] = useState(false);

  const { data: tiers, isLoading: tiersLoading } = useQuery<PlacementTier[]>({
    queryKey: ['/api/placement-tiers']
  });

  const { data: myPurchases, isLoading: purchasesLoading } = useQuery<PlacementPurchase[]>({
    queryKey: ['/api/host/placement-purchases']
  });

  const purchaseMutation = useMutation({
    mutationFn: async (data: { tierId: string; listingType: string; duration: string; paymentMethod: string }) => {
      const res = await apiRequest('POST', '/api/host/placement-purchases', data);
      return res.json();
    },
    onSuccess: (data: any) => {
      queryClient.invalidateQueries({ queryKey: ['/api/host/placement-purchases'] });
      setShowPaymentDialog(false);
      setSelectedTier(null);
      if (data.clientSecret) {
        toast({ title: "Redirecting to Payment", description: "Please complete your payment" });
        window.location.href = `/payment?client_secret=${data.clientSecret}&purchase_id=${data.purchaseId}`;
      } else {
        toast({ title: "Purchase Created", description: "Your placement has been activated" });
      }
    },
    onError: (error: any) => {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    }
  });

  const mpesaPurchaseMutation = useMutation({
    mutationFn: async (data: { tierId: string; listingType: string; duration: string; phoneNumber: string; amount: number }) => {
      const res = await apiRequest('POST', '/api/mpesa/placement-checkout', data);
      return res.json();
    },
    onSuccess: () => {
      setShowPaymentDialog(false);
      setSelectedTier(null);
      toast({ 
        title: "M-Pesa Request Sent", 
        description: "Check your phone for the M-Pesa payment prompt. Enter your PIN to complete purchase." 
      });
    },
    onError: (error: any) => {
      toast({ title: "M-Pesa Error", description: error.message, variant: "destructive" });
    }
  });

  const handlePaymentSubmit = (method: PaymentMethod, phoneNumber?: string) => {
    if (!selectedTier) return;
    
    const amount = getPrice(selectedTier);
    
    if (method === "card") {
      purchaseMutation.mutate({
        tierId: selectedTier.id,
        listingType: selectedListingType,
        duration: selectedDuration,
        paymentMethod: 'card'
      });
    } else if (method === "mpesa" && phoneNumber) {
      mpesaPurchaseMutation.mutate({
        tierId: selectedTier.id,
        listingType: selectedListingType,
        duration: selectedDuration,
        phoneNumber,
        amount
      });
    }
  };

  const isLoading = tiersLoading || purchasesLoading;

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  const tierColors: Record<string, string> = {
    bronze: 'from-amber-600 to-amber-800',
    gold: 'from-yellow-400 to-yellow-600',
    diamond: 'from-blue-300 to-purple-400'
  };

  const getPrice = (tier: PlacementTier) => {
    switch(selectedDuration) {
      case 'daily': return tier.priceDaily || tier.priceMonthly / 30;
      case 'weekly': return tier.priceWeekly || tier.priceMonthly / 4;
      default: return tier.priceMonthly;
    }
  };

  const activePurchases = (myPurchases || []).filter(p => p.status === 'active');

  return (
    <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="space-y-8">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-2">
            <Gem className="w-8 h-8 text-[#ff7e29]" /> Paid Placements
          </h1>
          <p className="text-gray-500">Boost your listings visibility with premium placements</p>
        </div>
      </div>

      {activePurchases.length > 0 && (
        <Card className="border-none shadow-sm rounded-2xl bg-gradient-to-r from-[#ff7e29]/10 to-yellow-50">
          <CardHeader>
            <CardTitle className="text-lg font-bold flex items-center gap-2">
              <CheckCircle2 className="w-5 h-5 text-green-600" /> Your Active Placements
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {activePurchases.map((purchase) => (
                <div key={purchase.id} className="p-4 bg-white rounded-xl border border-gray-100">
                  <div className="flex items-center justify-between mb-2">
                    <Badge style={{ backgroundColor: purchase.tier?.badgeColor || '#ccc' }} className="text-white">
                      {purchase.tier?.displayName || 'Unknown'}
                    </Badge>
                    <Badge className="bg-green-100 text-green-700">Active</Badge>
                  </div>
                  <p className="text-sm text-gray-600 capitalize mb-1">{purchase.listingType}</p>
                  <p className="text-xs text-gray-400">
                    Expires: {purchase.endDate ? new Date(purchase.endDate).toLocaleDateString() : 'N/A'}
                  </p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex justify-center gap-2 mb-6">
        {(['daily', 'weekly', 'monthly'] as const).map(duration => (
          <Button
            key={duration}
            variant={selectedDuration === duration ? 'default' : 'outline'}
            className={selectedDuration === duration ? 'bg-[#ff7e29]' : ''}
            onClick={() => setSelectedDuration(duration)}
            data-testid={`button-duration-${duration}`}
          >
            {duration.charAt(0).toUpperCase() + duration.slice(1)}
          </Button>
        ))}
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        {(tiers || []).map(tier => (
          <Card key={tier.id} className="border-none shadow-lg rounded-[2rem] overflow-hidden hover:shadow-xl transition-shadow">
            <div className={`h-32 bg-gradient-to-r ${tierColors[tier.name] || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
              <Gem className="w-16 h-16 text-white drop-shadow-lg" />
            </div>
            <CardContent className="p-6">
              <h3 className="text-2xl font-black text-gray-900 mb-2">{tier.displayName}</h3>
              
              <div className="mb-6">
                <div className="flex items-baseline gap-1">
                  <span className="text-4xl font-black text-[#ff7e29]">${(getPrice(tier) / 100).toFixed(2)}</span>
                  <span className="text-gray-500">/{selectedDuration}</span>
                </div>
              </div>

              <div className="mb-6">
                <p className="text-xs font-bold text-gray-400 uppercase mb-3">Features</p>
                <ul className="space-y-2">
                  {(tier.features || []).map((f, i) => (
                    <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                      <Check className="w-4 h-4 text-green-500 shrink-0" /> {f}
                    </li>
                  ))}
                </ul>
              </div>

              <Button 
                className="w-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 font-bold rounded-xl h-12"
                onClick={() => {
                  setSelectedTier(tier);
                  setShowPaymentDialog(true);
                }}
                data-testid={`button-select-tier-${tier.id}`}
              >
                Get {tier.displayName}
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {(!tiers || tiers.length === 0) && (
        <Card className="border-none shadow-sm rounded-2xl p-12 text-center">
          <Gem className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Placement Tiers Available</h3>
          <p className="text-gray-500">Placement tiers are being set up by the admin. Check back soon!</p>
        </Card>
      )}

      <Dialog open={showPaymentDialog} onOpenChange={setShowPaymentDialog}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Gem className="w-5 h-5" style={{ color: selectedTier?.badgeColor }} />
              {selectedTier?.displayName}
            </DialogTitle>
            <DialogDescription>
              Complete your placement purchase
            </DialogDescription>
          </DialogHeader>
          
          <div className="space-y-4 py-4">
            <div>
              <Label className="text-xs font-bold text-gray-500">Listing Type</Label>
              <div className="flex gap-2 mt-2">
                <Button
                  variant={selectedListingType === 'experience' ? 'default' : 'outline'}
                  className={selectedListingType === 'experience' ? 'bg-[#ff7e29]' : ''}
                  onClick={() => setSelectedListingType('experience')}
                  data-testid="button-type-experience"
                >
                  Experience
                </Button>
                <Button
                  variant={selectedListingType === 'safari' ? 'default' : 'outline'}
                  className={selectedListingType === 'safari' ? 'bg-[#ff7e29]' : ''}
                  onClick={() => setSelectedListingType('safari')}
                  data-testid="button-type-safari"
                >
                  Safari
                </Button>
              </div>
            </div>

            <div className="p-4 bg-gray-50 rounded-xl">
              <div className="flex justify-between items-center mb-2">
                <span className="text-gray-600">Duration</span>
                <span className="font-bold capitalize">{selectedDuration}</span>
              </div>
            </div>

            {selectedTier && (
              <PaymentMethodSelector
                onSubmit={handlePaymentSubmit}
                isLoading={purchaseMutation.isPending || mpesaPurchaseMutation.isPending}
                amount={getPrice(selectedTier)}
                buttonText="Purchase"
              />
            )}
          </div>
        </DialogContent>
      </Dialog>

      {/* Create Promotion Dialog */}
      <Dialog open={showPromotionDialog} onOpenChange={setShowPromotionDialog}>
        <DialogContent className="sm:max-w-lg">
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#ff7e29]" />
              Create Promotion
            </DialogTitle>
            <DialogDescription>
              Boost your experience to reach more customers
            </DialogDescription>
          </DialogHeader>
          
          <form onSubmit={(e) => {
            e.preventDefault();
            const formData = new FormData(e.currentTarget);
            createPromotionMutation.mutate({
              experienceId: formData.get('experienceId'),
              planName: selectedPromotionPlan || 'Basic Boost',
              amount: selectedPromotionPlan === 'Premium Boost' ? 4999 : selectedPromotionPlan === 'Standard Boost' ? 2999 : 999,
              durationDays: selectedPromotionPlan === 'Premium Boost' ? 30 : selectedPromotionPlan === 'Standard Boost' ? 14 : 7,
              paymentMethod: formData.get('paymentMethod'),
              promotionType: 'one_time'
            });
          }} className="space-y-6 py-4">
            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700">Select Experience</Label>
              <select 
                name="experienceId" 
                required 
                className="w-full px-3 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#ff7e29]"
                data-testid="select-promotion-experience"
              >
                <option value="">Choose an experience...</option>
                {hostExperiences.filter((exp: any) => exp.status === 'approved').map((exp: any) => (
                  <option key={exp.id} value={exp.id}>{exp.title}</option>
                ))}
              </select>
            </div>

            <div className="space-y-3">
              <Label className="text-sm font-bold text-gray-700">Choose a Plan</Label>
              <div className="grid grid-cols-3 gap-3">
                {[
                  { name: 'Basic Boost', price: 999, days: 7, color: 'bg-blue-500' },
                  { name: 'Standard Boost', price: 2999, days: 14, color: 'bg-purple-500' },
                  { name: 'Premium Boost', price: 4999, days: 30, color: 'bg-[#ff7e29]' }
                ].map((plan) => (
                  <button
                    key={plan.name}
                    type="button"
                    onClick={() => setSelectedPromotionPlan(plan.name)}
                    className={`p-4 rounded-xl border-2 text-center transition-all ${
                      selectedPromotionPlan === plan.name 
                        ? 'border-[#ff7e29] bg-orange-50' 
                        : 'border-gray-200 hover:border-gray-300'
                    }`}
                    data-testid={`button-plan-${plan.name.toLowerCase().replace(' ', '-')}`}
                  >
                    <div className={`w-8 h-8 ${plan.color} rounded-lg mx-auto mb-2 flex items-center justify-center`}>
                      <TrendingUp className="w-4 h-4 text-white" />
                    </div>
                    <p className="font-bold text-gray-900 text-sm">{plan.name}</p>
                    <p className="text-xs text-gray-500">{plan.days} days</p>
                    <p className="font-black text-[#ff7e29] mt-1">KES {(plan.price).toLocaleString()}</p>
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label className="text-sm font-bold text-gray-700">Payment Method</Label>
              <div className="flex gap-3">
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl cursor-pointer hover:border-[#ff7e29] flex-1">
                  <input type="radio" name="paymentMethod" value="card" defaultChecked className="text-[#ff7e29]" />
                  <CreditCard className="w-4 h-4 text-gray-500" />
                  <span className="text-sm font-medium">Card</span>
                </label>
                <label className="flex items-center gap-2 p-3 border border-gray-200 rounded-xl cursor-pointer hover:border-[#ff7e29] flex-1">
                  <input type="radio" name="paymentMethod" value="mpesa" className="text-[#ff7e29]" />
                  <Phone className="w-4 h-4 text-green-600" />
                  <span className="text-sm font-medium">M-Pesa</span>
                </label>
              </div>
            </div>

            <Button 
              type="submit" 
              className="w-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl font-bold"
              disabled={!selectedPromotionPlan || createPromotionMutation.isPending}
              data-testid="button-submit-promotion"
            >
              {createPromotionMutation.isPending ? (
                <><Loader2 className="w-4 h-4 mr-2 animate-spin" /> Processing...</>
              ) : (
                <>Create Promotion</>
              )}
            </Button>
          </form>
        </DialogContent>
      </Dialog>

      {(myPurchases || []).length > 0 && (
        <Card className="border-none shadow-sm rounded-2xl">
          <CardHeader>
            <CardTitle className="text-lg font-bold">Purchase History</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100">
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">Tier</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">Type</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">Amount</th>
                    <th className="px-4 py-3 text-left text-xs font-bold text-gray-400 uppercase">Expires</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {(myPurchases || []).map((purchase) => (
                    <tr key={purchase.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3">
                        <Badge style={{ backgroundColor: purchase.tier?.badgeColor || '#ccc' }} className="text-white">
                          {purchase.tier?.displayName || 'Unknown'}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 text-sm text-gray-600 capitalize">{purchase.listingType}</td>
                      <td className="px-4 py-3">
                        <Badge className={`text-xs ${
                          purchase.status === 'active' ? 'bg-green-100 text-green-700' :
                          purchase.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          purchase.status === 'expired' ? 'bg-gray-100 text-gray-600' :
                          'bg-red-100 text-red-700'
                        }`}>
                          {purchase.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-bold text-[#ff7e29]">${(purchase.amountPaid / 100).toFixed(2)}</td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {purchase.endDate ? new Date(purchase.endDate).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
}
