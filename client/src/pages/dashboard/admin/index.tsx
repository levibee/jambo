"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Textarea } from "@/components/ui/textarea"
import { useToast } from "@/hooks/use-toast"
import { useLocation } from "wouter"
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query"
import jsPDF from "jspdf"
import autoTable from "jspdf-autotable"
import {
  LayoutDashboard,
  Users,
  UserCheck,
  Car,
  ShieldCheck,
  DollarSign,
  Flag,
  Settings,
  Shield,
  Search,
  Radio,
  Play,
  MessageSquare,
  AlertCircle,
  Gavel,
  History,
  TrendingUp,
  Map,
  Filter,
  CheckCircle2,
  XCircle,
  Clock,
  PieChart as PieChartIcon,
  Globe,
  Database,
  Monitor,
  Activity,
  CreditCard,
  ChevronRight,
  RefreshCw,
  Download,
  Eye,
  Ban,
  AlertTriangle,
  CheckCircle,
  Send,
  Loader2,
  MapPin,
  Calendar,
  Phone,
  User,
  LogOut,
  Plus,
  BarChart3,
  Check,
  X,
  ArrowRight,
  Info,
  Building,
  Video,
  Maximize2,
  Volume2,
  VolumeX,
  Wifi,
  StopCircle,
  Star,
  Key,
  Gem,
  Grid2X2,
  Grid3X3,
  Minimize2,
  MessageCircle,
  Send as SendIcon,
  ShieldAlert,
  Upload
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip, BarChart, Bar, XAxis, YAxis, CartesianGrid, LineChart, Line } from 'recharts';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

import { Link } from "wouter"

interface TransferBooking {
  id: string;
  userId: string;
  transferType: string;
  pickup: string;
  dropoff: string;
  date: string;
  time: string;
  passengers: number;
  vehicleType: string;
  distance: number | null;
  estimatedPrice: number | null;
  status: string;
  driverId: string | null;
  driverName: string | null;
  driverPhone: string | null;
  paymentMethod: string | null;
  paymentStatus: string | null;
  createdAt: string;
}

interface Driver {
  id: string;
  name: string;
  phone: string;
  vehicleType: string;
  vehiclePlate: string;
  city: string;
  status: string;
  verified: boolean;
  rating: string;
  totalTrips: number;
}

interface Analytics {
  bookings: {
    transfers: number;
    safaris: number;
    experiences: number;
    total: number;
  };
  revenue: {
    transfers: number;
    safaris: number;
    experiences: number;
    total: number;
  };
  drivers: number;
  pendingTransfers: number;
  contactMessages: number;
  recentTransfers: TransferBooking[];
  recentSafaris: any[];
}

function LiveMonitoringTab() {
  const { toast } = useToast()
  
  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl font-black text-gray-900">Live Vehicle Tracking</h2>
            <p className="text-sm text-gray-500 font-medium">Real-time GPS monitoring of active rides</p>
          </div>
          <Badge className="bg-green-100 text-green-700 border-none font-black px-4 py-1.5 rounded-full">
            4 VEHICLES ACTIVE
          </Badge>
        </div>
        
        <div className="w-full h-[600px] bg-gray-100 rounded-[2rem] relative overflow-hidden border border-gray-200">
          <div className="absolute inset-0 opacity-20">
            <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
              <path d="M0,20 Q20,10 40,20 T80,10 T100,20" fill="none" stroke="black" strokeWidth="0.5" />
              <path d="M10,0 Q20,30 10,60 T20,100" fill="none" stroke="black" strokeWidth="0.5" />
              <path d="M0,80 Q50,70 100,80" fill="none" stroke="black" strokeWidth="0.5" />
            </svg>
          </div>
          
          {[
            { x: '45%', y: '30%', plate: 'KDD 123X', driver: 'James K.' },
            { x: '60%', y: '55%', plate: 'KDE 456Y', driver: 'Sarah W.' },
            { x: '25%', y: '70%', plate: 'KCA 789Z', driver: 'Michael O.' },
            { x: '75%', y: '40%', plate: 'KBT 222W', driver: 'Grace L.' }
          ].map((v, i) => (
            <motion.div 
              key={i}
              className="absolute z-10"
              style={{ left: v.x, top: v.y }}
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <div className="relative group cursor-pointer">
                <div className="bg-[#ff7e29] p-3 rounded-full shadow-lg shadow-orange-500/50">
                  <Car className="w-5 h-5 text-white" />
                </div>
                <div className="absolute top-full left-1/2 -translate-x-1/2 mt-2 bg-white px-3 py-2 rounded-xl shadow-xl border border-gray-100 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  <p className="text-xs font-black text-gray-900">{v.plate}</p>
                  <p className="text-[10px] text-gray-500">{v.driver}</p>
                </div>
              </div>
            </motion.div>
          ))}
          
          <div className="absolute bottom-6 right-6 flex flex-col gap-2">
            <Button size="icon" className="bg-white hover:bg-gray-50 text-gray-900 rounded-xl shadow-lg border border-gray-100"><Plus className="w-4 h-4" /></Button>
            <Button size="icon" className="bg-white hover:bg-gray-50 text-gray-900 rounded-xl shadow-lg border border-gray-100"><ArrowRight className="w-4 h-4 rotate-90" /></Button>
          </div>
        </div>
      </Card>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black">Live Virtual Experiences</CardTitle>
            <p className="text-xs text-gray-400">Monitor active virtual safari streams and sessions</p>
          </div>
          <Badge variant="destructive" className="animate-pulse">2 ACTIVE STREAMS</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          {[
            { id: 1, host: "Guide David", title: "Maasai Mara Live Safari", viewers: 452, duration: "45:12", status: "High Quality" },
            { id: 2, host: "Chef Maria", title: "Live Swahili Cooking", viewers: 124, duration: "12:05", status: "High Quality" },
          ].map(s => (
            <div key={s.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-16 h-10 bg-black rounded-lg flex items-center justify-center relative overflow-hidden group cursor-pointer">
                   <div className="absolute inset-0 bg-gradient-to-tr from-red-600/20 to-transparent animate-pulse" />
                   <Play className="w-4 h-4 text-white relative z-10" />
                </div>
                <div>
                  <p className="font-bold text-sm">{s.title}</p>
                  <p className="text-xs text-gray-500">{s.host} • {s.viewers} viewers • {s.duration}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="rounded-xl" onClick={() => toast({ title: "Opening Stream", description: `Loading ${s.title}...` })}>Watch</Button>
                <Button size="sm" variant="destructive" className="rounded-xl" onClick={() => toast({ title: "Session Terminated", description: `${s.title} has been ended.`, variant: "destructive" })}>Kill</Button>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  )
}

interface VirtualExperience {
  id: string;
  hostId: string;
  title: string;
  description: string;
  location: string;
  priceUsd: number;
  thumbnailUrl: string | null;
  isVirtual: boolean | null;
  isLive: boolean | null;
  streamUrl: string | null;
  rankingPosition: number | null;
  placementFee: number | null;
  viewerCount: number | null;
  totalViews: number | null;
  currentViewers?: number;
  scheduledAt: string | null;
}

function VirtualExperiencesMonitoringTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedExperience, setSelectedExperience] = useState<VirtualExperience | null>(null);
  const [showAnalytics, setShowAnalytics] = useState(false);
  const [gridMonitorMode, setGridMonitorMode] = useState(false);
  const [gridSize, setGridSize] = useState<2 | 3 | 4>(2);
  const [expandedStreamId, setExpandedStreamId] = useState<string | null>(null);
  const [showChat, setShowChat] = useState(false);
  const [selectedChatStream, setSelectedChatStream] = useState<string | null>(null);

  const { data, isLoading, refetch } = useQuery<{
    experiences: VirtualExperience[];
    liveExperiences: VirtualExperience[];
    scheduledExperiences: VirtualExperience[];
    stats: { total: number; live: number; scheduled: number; totalViewers: number };
  }>({
    queryKey: ['admin-virtual-experiences'],
    queryFn: async () => {
      const res = await fetch('/api/admin/virtual-experiences');
      if (!res.ok) throw new Error('Failed to fetch virtual experiences');
      return res.json();
    },
    refetchInterval: 10000
  });

  const { data: analyticsData } = useQuery<{
    locationData: { name: string; count: number; code?: string }[];
    stats: { totalExperiences: number; liveNow: number; totalViews: number; uniqueViewers: number; currentViewers: number; countries: number };
    topExperiences: { id: string; title: string; views: number; isLive: boolean }[];
  }>({
    queryKey: ['admin-virtual-analytics'],
    queryFn: async () => {
      const res = await fetch('/api/admin/virtual-experiences/analytics');
      if (!res.ok) throw new Error('Failed to fetch analytics');
      return res.json();
    },
    refetchInterval: 30000
  });

  const endStreamMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/virtual-experiences/${id}/end-stream`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to end stream');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-virtual-experiences'] });
      toast({ title: "Stream Ended", description: "The virtual experience has been stopped." });
    }
  });

  const goLiveMutation = useMutation({
    mutationFn: async ({ id, streamUrl }: { id: string; streamUrl?: string }) => {
      const res = await fetch(`/api/admin/virtual-experiences/${id}/go-live`, { 
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ streamUrl })
      });
      if (!res.ok) throw new Error('Failed to go live');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-virtual-experiences'] });
      toast({ title: "Now Live!", description: "The virtual experience is now streaming." });
    }
  });

  const updateRankingMutation = useMutation({
    mutationFn: async ({ id, rankingPosition, placementFee }: { id: string; rankingPosition: number; placementFee: number }) => {
      const res = await fetch(`/api/admin/virtual-experiences/${id}/update-ranking`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ rankingPosition, placementFee })
      });
      if (!res.ok) throw new Error('Failed to update ranking');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-virtual-experiences'] });
      toast({ title: "Ranking Updated", description: "Placement position has been updated." });
    }
  });

  const COLORS = ['#ff7e29', '#3b82f6', '#10b981', '#f59e0b', '#ef4444', '#8b5cf6', '#ec4899', '#06b6d4'];

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Virtual Experiences Control</h2>
          <p className="text-sm text-gray-500">Monitor and manage live virtual safaris and experiences</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button 
            variant={gridMonitorMode ? "default" : "outline"} 
            className={`rounded-md ${gridMonitorMode ? 'bg-[#ff7e29]' : ''}`}
            onClick={() => setGridMonitorMode(!gridMonitorMode)}
            data-testid="button-grid-monitor"
          >
            <Grid2X2 className="w-4 h-4 mr-2" /> {gridMonitorMode ? 'Exit Grid' : 'Grid Monitor'}
          </Button>
          <Button variant="outline" className="rounded-md" onClick={() => setShowAnalytics(!showAnalytics)}>
            <PieChartIcon className="w-4 h-4 mr-2" /> {showAnalytics ? 'Hide Analytics' : 'Show Analytics'}
          </Button>
          <Button className="bg-[#ff7e29] rounded-md" onClick={() => refetch()}>
            <RefreshCw className="w-4 h-4 mr-2" /> Refresh
          </Button>
        </div>
      </div>

      {gridMonitorMode && (
        <LiveStreamGridMonitor 
          streams={data?.liveExperiences || []}
          gridSize={gridSize}
          setGridSize={setGridSize}
          expandedStreamId={expandedStreamId}
          setExpandedStreamId={setExpandedStreamId}
          showChat={showChat}
          setShowChat={setShowChat}
          selectedChatStream={selectedChatStream}
          setSelectedChatStream={setSelectedChatStream}
          onEndStream={(id) => endStreamMutation.mutate(id)}
          onRefresh={refetch}
        />
      )}

      {!gridMonitorMode && (
        <>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-4 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Experiences</p>
          <p className="text-2xl font-black text-gray-900">{data?.stats.total || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-red-50 rounded-2xl">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Live Now</p>
          </div>
          <p className="text-2xl font-black text-red-700">{data?.stats.live || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Current Viewers</p>
          <p className="text-2xl font-black text-blue-700">{data?.stats.totalViewers || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Countries</p>
          <p className="text-2xl font-black text-green-700">{analyticsData?.stats.countries || 0}</p>
        </Card>
      </div>

      {showAnalytics && analyticsData && (
        <Card className="border-none shadow-sm rounded-2xl bg-white p-6">
          <h3 className="text-lg font-black mb-4">Viewer Analytics</h3>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <p className="text-sm font-bold text-gray-600 mb-4">Viewers by Location</p>
              <div className="h-[250px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={analyticsData.locationData.slice(0, 8)}
                      dataKey="count"
                      nameKey="name"
                      cx="50%"
                      cy="50%"
                      outerRadius={80}
                      label={({ name, percent }) => `${name} (${(percent * 100).toFixed(0)}%)`}
                    >
                      {analyticsData.locationData.slice(0, 8).map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <RechartsTooltip />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>
            <div>
              <p className="text-sm font-bold text-gray-600 mb-4">Top Experiences</p>
              <div className="space-y-3">
                {analyticsData.topExperiences.map((exp, i) => (
                  <div key={exp.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-xl">
                    <div className="flex items-center gap-3">
                      <span className="w-6 h-6 rounded-full bg-[#ff7e29] text-white text-xs flex items-center justify-center font-bold">{i + 1}</span>
                      <span className="font-medium text-sm">{exp.title}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      {exp.isLive && <Badge className="bg-red-100 text-red-700 border-none text-xs">LIVE</Badge>}
                      <span className="text-sm text-gray-500">{exp.views?.toLocaleString() || 0} views</span>
                    </div>
                  </div>
                ))}
                {analyticsData.topExperiences.length === 0 && (
                  <p className="text-sm text-gray-400 text-center py-4">No experience data yet</p>
                )}
              </div>
            </div>
          </div>
        </Card>
      )}

      {data?.liveExperiences && data.liveExperiences.length > 0 && (
        <Card className="border-none shadow-sm rounded-2xl bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse" />
              <CardTitle className="text-lg font-black">Live Streams ({data.liveExperiences.length})</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
              {data.liveExperiences.map((exp) => (
                <div 
                  key={exp.id} 
                  className={`relative rounded-2xl overflow-hidden bg-gray-900 aspect-video cursor-pointer group ${selectedExperience?.id === exp.id ? 'ring-4 ring-[#ff7e29]' : ''}`}
                  onClick={() => setSelectedExperience(selectedExperience?.id === exp.id ? null : exp)}
                  data-testid={`stream-${exp.id}`}
                >
                  <div 
                    className="absolute inset-0 bg-cover bg-center"
                    style={{ backgroundImage: exp.thumbnailUrl ? `url(${exp.thumbnailUrl})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
                  >
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  </div>
                  
                  <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
                    <Badge className="bg-red-500 text-white border-none font-bold text-xs">
                      <Wifi className="w-3 h-3 mr-1 animate-pulse" /> LIVE
                    </Badge>
                    <Badge className="bg-black/60 backdrop-blur text-white border-none">
                      <Users className="w-3 h-3 mr-1" /> {exp.currentViewers || exp.viewerCount || 0}
                    </Badge>
                  </div>
                  
                  <div className="absolute bottom-3 left-3 right-3 z-10">
                    <p className="font-bold text-white text-sm truncate">{exp.title}</p>
                    <p className="text-xs text-gray-300">{exp.location}</p>
                  </div>
                  
                  <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/40 z-10">
                    <div className="flex gap-2">
                      <Button 
                        size="sm" 
                        variant="secondary" 
                        className="rounded-xl"
                        onClick={(e) => { e.stopPropagation(); setSelectedExperience(exp); }}
                      >
                        <Maximize2 className="w-4 h-4" />
                      </Button>
                      <Button 
                        size="sm" 
                        variant="destructive" 
                        className="rounded-xl"
                        onClick={(e) => { e.stopPropagation(); endStreamMutation.mutate(exp.id); }}
                      >
                        <StopCircle className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      <Card className="border-none shadow-sm rounded-2xl bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-lg font-black">All Virtual Experiences</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {data?.experiences?.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <Video className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No virtual experiences yet</p>
                <p className="text-sm">Virtual experiences will appear here when hosts create them</p>
              </div>
            ) : (
              data?.experiences?.map((exp) => (
                <div key={exp.id} className="p-4 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all">
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                      <div 
                        className="w-20 h-12 rounded-xl bg-cover bg-center bg-gray-100 relative overflow-hidden"
                        style={{ backgroundImage: exp.thumbnailUrl ? `url(${exp.thumbnailUrl})` : undefined }}
                      >
                        {exp.isLive && (
                          <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900">{exp.title}</p>
                        <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                          <span>{exp.location}</span>
                          <span>•</span>
                          <span>${exp.priceUsd}</span>
                          <span>•</span>
                          <span>{exp.totalViews || 0} total views</span>
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      {exp.isLive ? (
                        <Badge className="bg-red-100 text-red-700 border-none font-bold">
                          <Wifi className="w-3 h-3 mr-1" /> LIVE
                        </Badge>
                      ) : (
                        <Badge className="bg-gray-100 text-gray-600 border-none">Offline</Badge>
                      )}
                      {(exp.rankingPosition || 0) > 0 && (
                        <Badge className="bg-yellow-100 text-yellow-700 border-none font-bold">
                          Rank #{exp.rankingPosition}
                        </Badge>
                      )}
                      <div className="flex gap-2">
                        {exp.isLive ? (
                          <Button 
                            size="sm" 
                            variant="destructive" 
                            className="rounded-xl"
                            onClick={() => endStreamMutation.mutate(exp.id)}
                            disabled={endStreamMutation.isPending}
                          >
                            <StopCircle className="w-4 h-4 mr-1" /> End
                          </Button>
                        ) : (
                          <Button 
                            size="sm" 
                            className="rounded-xl bg-green-600 hover:bg-green-700"
                            onClick={() => goLiveMutation.mutate({ id: exp.id })}
                            disabled={goLiveMutation.isPending}
                          >
                            <Play className="w-4 h-4 mr-1" /> Go Live
                          </Button>
                        )}
                        <Select 
                          value={String(exp.rankingPosition || 0)}
                          onValueChange={(val) => updateRankingMutation.mutate({ 
                            id: exp.id, 
                            rankingPosition: parseInt(val), 
                            placementFee: parseInt(val) * 100 
                          })}
                        >
                          <SelectTrigger className="w-[100px] h-9 rounded-xl text-xs">
                            <SelectValue placeholder="Rank" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="0">No Rank</SelectItem>
                            <SelectItem value="1">Rank #1</SelectItem>
                            <SelectItem value="2">Rank #2</SelectItem>
                            <SelectItem value="3">Rank #3</SelectItem>
                            <SelectItem value="5">Rank #5</SelectItem>
                            <SelectItem value="10">Rank #10</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Dialog open={!!selectedExperience} onOpenChange={() => setSelectedExperience(null)}>
        <DialogContent className="max-w-4xl p-0 bg-gray-900 border-none overflow-hidden">
          {selectedExperience && (
            <div className="relative aspect-video">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: selectedExperience.thumbnailUrl ? `url(${selectedExperience.thumbnailUrl})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
              >
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
              </div>
              
              <div className="absolute top-4 left-4 right-4 flex justify-between z-10">
                <Badge className="bg-red-500 text-white border-none font-bold">
                  <Wifi className="w-3 h-3 mr-1 animate-pulse" /> LIVE
                </Badge>
                <div className="flex gap-2">
                  <Badge className="bg-black/60 backdrop-blur text-white border-none">
                    <Users className="w-3 h-3 mr-1" /> {selectedExperience.currentViewers || selectedExperience.viewerCount || 0} watching
                  </Badge>
                  <Badge className="bg-black/60 backdrop-blur text-white border-none">
                    <Globe className="w-3 h-3 mr-1" /> {analyticsData?.stats.countries || 0} countries
                  </Badge>
                </div>
              </div>
              
              <div className="absolute inset-0 flex items-center justify-center z-10">
                <div className="text-center">
                  <div className="w-20 h-20 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mb-4 mx-auto" />
                  <p className="text-white font-bold text-lg">{selectedExperience.title}</p>
                  <p className="text-gray-400 text-sm">{selectedExperience.location}</p>
                </div>
              </div>
              
              <div className="absolute bottom-4 left-4 right-4 flex justify-between items-end z-10">
                <div className="text-white">
                  <p className="font-black text-xl">{selectedExperience.title}</p>
                  <p className="text-gray-300 text-sm">{selectedExperience.location} • ${selectedExperience.priceUsd}</p>
                </div>
                <Button 
                  variant="destructive" 
                  className="rounded-xl"
                  onClick={() => { endStreamMutation.mutate(selectedExperience.id); setSelectedExperience(null); }}
                >
                  <StopCircle className="w-4 h-4 mr-2" /> End Stream
                </Button>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
      </>
      )}
    </div>
  );
}

interface LiveStreamGridMonitorProps {
  streams: VirtualExperience[];
  gridSize: 2 | 3 | 4;
  setGridSize: (size: 2 | 3 | 4) => void;
  expandedStreamId: string | null;
  setExpandedStreamId: (id: string | null) => void;
  showChat: boolean;
  setShowChat: (show: boolean) => void;
  selectedChatStream: string | null;
  setSelectedChatStream: (id: string | null) => void;
  onEndStream: (id: string) => void;
  onRefresh: () => void;
}

interface ChatMessage {
  id: string;
  streamId: string;
  userId: string;
  username: string;
  message: string;
  timestamp: Date;
  flagged?: boolean;
  flagReason?: string;
}

const BLOCKED_PATTERNS = [
  /\b\d{10,}\b/g,
  /\+?\d{1,3}[-.\s]?\(?\d{2,3}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}\b/g,
  /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/g,
  /\b(whatsapp|telegram|signal|snapchat|instagram|facebook|twitter|tiktok)\b/gi,
  /\b(call me|text me|dm me|message me|contact me)\b/gi,
  /\b(nude|naked|sex|porn|xxx|nsfw)\b/gi,
  /\b(meet up|hook up|dating|single)\b/gi,
];

function moderateMessage(message: string): { isBlocked: boolean; reason: string } {
  for (const pattern of BLOCKED_PATTERNS) {
    if (pattern.test(message)) {
      pattern.lastIndex = 0;
      if (/\d{10,}|\+?\d{1,3}[-.\s]?\(?\d{2,3}\)?[-.\s]?\d{3,4}[-.\s]?\d{4}/.test(message)) {
        return { isBlocked: true, reason: "Phone numbers are not allowed" };
      }
      if (/[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}/.test(message)) {
        return { isBlocked: true, reason: "Email addresses are not allowed" };
      }
      if (/(whatsapp|telegram|signal|snapchat|instagram|facebook|twitter|tiktok)/i.test(message)) {
        return { isBlocked: true, reason: "Social media handles are not allowed" };
      }
      if (/(nude|naked|sex|porn|xxx|nsfw)/i.test(message)) {
        return { isBlocked: true, reason: "Adult content is not allowed" };
      }
      return { isBlocked: true, reason: "Contact sharing is not allowed" };
    }
  }
  return { isBlocked: false, reason: "" };
}

function LiveStreamGridMonitor({ 
  streams, 
  gridSize, 
  setGridSize, 
  expandedStreamId, 
  setExpandedStreamId,
  showChat,
  setShowChat,
  selectedChatStream,
  setSelectedChatStream,
  onEndStream,
  onRefresh 
}: LiveStreamGridMonitorProps) {
  const { toast } = useToast();
  const [chatInput, setChatInput] = useState("");
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>([
    { id: "1", streamId: "demo", userId: "user1", username: "Safari Fan", message: "Amazing view!", timestamp: new Date(), flagged: false },
    { id: "2", streamId: "demo", userId: "user2", username: "Wildlife Lover", message: "Can you zoom in on that lion?", timestamp: new Date(), flagged: false },
    { id: "3", streamId: "demo", userId: "user3", username: "First Timer", message: "This is incredible!", timestamp: new Date(), flagged: false },
  ]);

  const handleSendMessage = () => {
    if (!chatInput.trim()) return;
    
    const modResult = moderateMessage(chatInput);
    if (modResult.isBlocked) {
      toast({ 
        title: "Message Blocked", 
        description: modResult.reason, 
        variant: "destructive" 
      });
      return;
    }

    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      streamId: selectedChatStream || "demo",
      userId: "admin",
      username: "Admin",
      message: chatInput,
      timestamp: new Date(),
      flagged: false
    };
    
    setChatMessages(prev => [...prev, newMessage]);
    setChatInput("");
  };

  const handleDeleteMessage = (messageId: string) => {
    setChatMessages(prev => prev.filter(m => m.id !== messageId));
    toast({ title: "Message Deleted", description: "The message has been removed" });
  };

  const gridColsClass = {
    2: "grid-cols-2",
    3: "grid-cols-3", 
    4: "grid-cols-4"
  }[gridSize];

  const expandedStream = expandedStreamId ? streams.find(s => s.id === expandedStreamId) : null;

  return (
    <Card className="border-none shadow-sm rounded-md bg-gray-900 overflow-hidden">
      <div className="flex items-center justify-between p-4 bg-gray-800 border-b border-gray-700">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
            <span className="text-white font-bold text-sm">{streams.length} Live Streams</span>
          </div>
        </div>
        
        <div className="flex items-center gap-2">
          <span className="text-gray-400 text-xs mr-2">Grid Size:</span>
          {([2, 3, 4] as const).map(size => (
            <Button 
              key={size}
              size="sm"
              variant={gridSize === size ? "default" : "ghost"}
              className={gridSize === size ? "bg-[#ff7e29] text-white" : "text-gray-400"}
              onClick={() => setGridSize(size)}
              data-testid={`button-grid-${size}x${size}`}
            >
              {size}x{size}
            </Button>
          ))}
          <div className="w-px h-6 bg-gray-600 mx-2" />
          <Button 
            size="sm" 
            variant={showChat ? "default" : "ghost"}
            className={showChat ? "bg-[#ff7e29]" : "text-gray-400"}
            onClick={() => setShowChat(!showChat)}
            data-testid="button-toggle-chat"
          >
            <MessageCircle className="w-4 h-4" />
          </Button>
          <Button size="sm" variant="ghost" className="text-gray-400" onClick={onRefresh} data-testid="button-refresh-grid">
            <RefreshCw className="w-4 h-4" />
          </Button>
        </div>
      </div>

      <div className="flex">
        <div className={`flex-1 p-2 ${showChat ? 'w-2/3' : 'w-full'}`}>
          {expandedStream ? (
            <div className="relative w-full aspect-video bg-black rounded-md overflow-hidden">
              <div 
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: expandedStream.thumbnailUrl ? `url(${expandedStream.thumbnailUrl})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
              >
                <div className="absolute inset-0 bg-black/30" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Play className="w-16 h-16 text-white/80" />
                </div>
              </div>
              
              <div className="absolute top-3 left-3 right-3 flex justify-between items-start z-10">
                <Badge className="bg-red-500 text-white border-none font-bold">
                  <Wifi className="w-3 h-3 mr-1 animate-pulse" /> LIVE
                </Badge>
                <Badge className="bg-black/60 backdrop-blur text-white border-none">
                  <Users className="w-3 h-3 mr-1" /> {expandedStream.currentViewers || 0}
                </Badge>
              </div>
              
              <div className="absolute bottom-3 left-3 right-3 z-10 flex justify-between items-end">
                <div>
                  <p className="font-bold text-white">{expandedStream.title}</p>
                  <p className="text-sm text-gray-300">{expandedStream.location}</p>
                </div>
                <div className="flex gap-2">
                  <Button size="sm" variant="secondary" onClick={() => setExpandedStreamId(null)} data-testid="button-minimize-stream">
                    <Minimize2 className="w-4 h-4" />
                  </Button>
                  <Button size="sm" variant="destructive" onClick={() => onEndStream(expandedStream.id)} data-testid="button-end-expanded-stream">
                    <StopCircle className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </div>
          ) : (
            <div className={`grid ${gridColsClass} gap-2`}>
              {streams.length === 0 ? (
                <div className="col-span-full py-20 text-center">
                  <Video className="w-16 h-16 mx-auto mb-4 text-gray-600" />
                  <p className="text-gray-400 font-bold">No Live Streams</p>
                  <p className="text-gray-500 text-sm">Live streams will appear here when hosts go live</p>
                </div>
              ) : (
                streams.map(stream => (
                  <div 
                    key={stream.id}
                    className="relative aspect-video bg-black rounded-md overflow-hidden group cursor-pointer"
                    onClick={() => setExpandedStreamId(stream.id)}
                    data-testid={`grid-stream-${stream.id}`}
                  >
                    <div 
                      className="absolute inset-0 bg-cover bg-center"
                      style={{ backgroundImage: stream.thumbnailUrl ? `url(${stream.thumbnailUrl})` : 'linear-gradient(135deg, #1a1a2e 0%, #16213e 100%)' }}
                    >
                      <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors" />
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Maximize2 className="w-8 h-8 text-white" />
                      </div>
                    </div>
                    
                    <div className="absolute top-2 left-2 right-2 flex justify-between items-start z-10">
                      <Badge className="bg-red-500 text-white border-none text-[10px] px-1.5 py-0.5">
                        LIVE
                      </Badge>
                      <Badge className="bg-black/60 backdrop-blur text-white border-none text-[10px] px-1.5 py-0.5">
                        {stream.currentViewers || 0}
                      </Badge>
                    </div>
                    
                    <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-black/80 to-transparent z-10">
                      <p className="font-bold text-white text-xs truncate">{stream.title}</p>
                      <p className="text-[10px] text-gray-300 truncate">{stream.location}</p>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}
        </div>

        {showChat && (
          <div className="w-1/3 border-l border-gray-700 flex flex-col bg-gray-800">
            <div className="p-3 border-b border-gray-700 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageCircle className="w-4 h-4 text-[#ff7e29]" />
                <span className="text-white font-bold text-sm">Live Chat</span>
              </div>
              <Badge className="bg-green-500/20 text-green-400 border-none text-xs">
                Moderation Active
              </Badge>
            </div>
            
            <div className="flex-1 overflow-y-auto p-3 space-y-2 max-h-[400px]">
              {chatMessages.map(msg => (
                <div key={msg.id} className={`p-2 rounded-md ${msg.flagged ? 'bg-red-900/30 border border-red-500/50' : 'bg-gray-700/50'}`}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-[#ff7e29]">{msg.username}</span>
                    <div className="flex items-center gap-1">
                      <span className="text-[10px] text-gray-500">
                        {msg.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                      <Button 
                        size="icon" 
                        variant="ghost" 
                        onClick={() => handleDeleteMessage(msg.id)}
                        data-testid={`button-delete-msg-${msg.id}`}
                      >
                        <X className="w-3 h-3" />
                      </Button>
                    </div>
                  </div>
                  <p className="text-sm text-gray-200">{msg.message}</p>
                  {msg.flagged && (
                    <div className="mt-1 flex items-center gap-1 text-red-400 text-[10px]">
                      <ShieldAlert className="w-3 h-3" />
                      <span>{msg.flagReason}</span>
                    </div>
                  )}
                </div>
              ))}
            </div>
            
            <div className="p-3 border-t border-gray-700">
              <div className="flex gap-2">
                <Input 
                  value={chatInput}
                  onChange={(e) => setChatInput(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleSendMessage()}
                  placeholder="Send admin message..."
                  className="bg-gray-700 border-gray-600 text-white placeholder:text-gray-500"
                  data-testid="input-chat-message"
                />
                <Button 
                  size="icon" 
                  className="bg-[#ff7e29]" 
                  onClick={handleSendMessage}
                  data-testid="button-send-chat"
                >
                  <SendIcon className="w-4 h-4" />
                </Button>
              </div>
              <p className="text-[10px] text-gray-500 mt-2 flex items-center gap-1">
                <ShieldAlert className="w-3 h-3" />
                Auto-moderation blocks contact details and adult content
              </p>
            </div>
          </div>
        )}
      </div>
    </Card>
  );
}

function PartnerManagementTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddPartner, setShowAddPartner] = useState(false);

  const { data, isLoading } = useQuery<{ partners: any[], stats: any }>({
    queryKey: ['admin-partners']
  });

  const { data: vehiclesData } = useQuery<{ vehicles: any[] }>({
    queryKey: ['admin-vehicles']
  });

  const addPartnerMutation = useMutation({
    mutationFn: async (partnerData: any) => {
      const res = await fetch('/api/admin/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(partnerData)
      });
      if (!res.ok) throw new Error('Failed to add partner');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-partners'] });
      setShowAddPartner(false);
      toast({ title: "Success", description: "Partner added successfully" });
    }
  });

  const settleDuesMutation = useMutation({
    mutationFn: async ({ id, amount }: { id: string, amount?: number }) => {
      const res = await fetch(`/api/admin/partners/${id}/settle-dues`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ amount })
      });
      if (!res.ok) throw new Error('Failed to settle dues');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-partners'] });
      toast({ title: "Dues Settled", description: "Partner dues have been cleared" });
    }
  });

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  const stats = data?.stats || { total: 0, active: 0, totalVehicles: 0, totalDues: 0, totalRevenue: 0 };

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Partner Management</h2>
          <p className="text-sm text-gray-500">Manage fleet partners and their financials</p>
        </div>
        <Dialog open={showAddPartner} onOpenChange={setShowAddPartner}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff7e29] rounded-xl font-bold" data-testid="button-add-partner">
              <Plus className="w-4 h-4 mr-2" /> Add Partner
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Fleet Partner</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addPartnerMutation.mutate({
                name: formData.get('name'),
                contactName: formData.get('contactName'),
                email: formData.get('email'),
                phone: formData.get('phone'),
                commissionRate: parseInt(formData.get('commissionRate') as string || '20'),
              });
            }} className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Company Name</Label>
                <Input name="name" placeholder="Premium Fleet Ltd" required />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Contact Name</Label>
                  <Input name="contactName" placeholder="John Doe" />
                </div>
                <div className="space-y-2">
                  <Label>Phone</Label>
                  <Input name="phone" placeholder="+254..." />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Email</Label>
                  <Input name="email" type="email" placeholder="partner@company.com" />
                </div>
                <div className="space-y-2">
                  <Label>Commission Rate (%)</Label>
                  <Input name="commissionRate" type="number" defaultValue="20" />
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#ff7e29]" disabled={addPartnerMutation.isPending}>
                {addPartnerMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Add Partner
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Partners</p>
          <p className="text-3xl font-black text-gray-900">{stats.active}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Fleet</p>
          <p className="text-3xl font-black text-gray-900">{stats.totalVehicles}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-orange-50 rounded-2xl">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Pending Dues</p>
          <p className="text-3xl font-black text-orange-700">${(stats.totalDues / 100).toLocaleString()}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Revenue Generated</p>
          <p className="text-3xl font-black text-green-700">${(stats.totalRevenue / 100).toLocaleString()}</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">
        <Card className="lg:col-span-2 border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader className="flex flex-row items-center justify-between gap-2">
            <CardTitle className="text-xl font-black">Fleet Vehicles</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {vehiclesData?.vehicles?.slice(0, 5).map((v: any) => (
                <div key={v.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between" data-testid={`vehicle-${v.id}`}>
                  <div className="flex items-center gap-4">
                    <div className="bg-white p-3 rounded-lg shadow-sm border border-gray-100">
                      <Car className="w-5 h-5 text-gray-600" />
                    </div>
                    <div>
                      <p className="font-bold text-sm">{v.type || 'Vehicle'} <span className="text-gray-400 font-normal">({v.plate})</span></p>
                      <p className="text-xs text-gray-500">Driver: <span className={!v.driverName ? 'text-red-500 font-bold' : 'text-[#ff7e29] font-bold'}>{v.driverName || 'Unassigned'}</span></p>
                    </div>
                  </div>
                  <Badge variant="outline">{v.type || 'Unknown'}</Badge>
                </div>
              ))}
              {(!vehiclesData?.vehicles || vehiclesData.vehicles.length === 0) && (
                <div className="p-8 text-center text-gray-400">
                  <Car className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">No vehicles in fleet</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black">Partner Financials</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            {data?.partners?.map((p: any) => (
              <div key={p.id} className="space-y-3" data-testid={`partner-${p.id}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-bold text-sm">{p.name}</p>
                    <p className="text-xs text-gray-500">{p.vehicleCount || 0} vehicles • {p.driverCount || 0} drivers</p>
                  </div>
                  <Badge variant={p.pendingDues > 0 ? 'destructive' : 'secondary'} className="text-[10px]">
                    ${((p.pendingDues || 0) / 100).toLocaleString()} Due
                  </Badge>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button size="sm" variant="outline" className="rounded-xl text-[10px] h-8" onClick={() => toast({ title: "Report Generated", description: `Financial summary for ${p.name} ready for download.` })} data-testid={`button-report-${p.id}`}>
                    <Download className="w-3 h-3 mr-1" /> Report
                  </Button>
                  <Button 
                    size="sm" 
                    variant="default"
                    className="rounded-xl text-[10px] h-8" 
                    onClick={() => settleDuesMutation.mutate({ id: p.id })}
                    disabled={settleDuesMutation.isPending || !p.pendingDues}
                    data-testid={`button-settle-${p.id}`}
                  >
                    {settleDuesMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin mr-1" /> : null}
                    Settle Dues
                  </Button>
                </div>
                <div className="border-b border-gray-100 pt-2" />
              </div>
            ))}
            {(!data?.partners || data.partners.length === 0) && (
              <div className="text-center text-gray-400 py-4">
                <p className="text-sm">No partners yet</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

interface AdminUser {
  id: string;
  email: string | null;
  firstName: string | null;
  lastName: string | null;
  profileImageUrl: string | null;
  authProvider: string | null;
  role: string | null;
  createdAt: string | null;
}

interface UserStats {
  total: number;
  admins: number;
  hosts: number;
  drivers: number;
  clients: number;
}

function RoleManagementTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [searchTerm, setSearchTerm] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("all");

  const { data, isLoading } = useQuery<{ users: AdminUser[]; stats: UserStats }>({
    queryKey: ['admin-users'],
    queryFn: async () => {
      const res = await fetch('/api/admin/users');
      if (!res.ok) throw new Error('Failed to fetch users');
      return res.json();
    }
  });

  const updateRoleMutation = useMutation({
    mutationFn: async ({ userId, role }: { userId: string; role: string }) => {
      const res = await fetch(`/api/admin/users/${userId}/role`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ role })
      });
      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || 'Failed to update role');
      }
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-users'] });
      toast({ title: "Role Updated", description: "User role has been updated successfully." });
    },
    onError: (error: Error) => {
      toast({ title: "Update Failed", description: error.message, variant: "destructive" });
    }
  });

  const filteredUsers = data?.users?.filter(user => {
    const matchesSearch = 
      (user.email?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.firstName?.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (user.lastName?.toLowerCase().includes(searchTerm.toLowerCase()));
    const matchesRole = roleFilter === "all" || (user.role || 'client') === roleFilter;
    return matchesSearch && matchesRole;
  }) || [];

  const getRoleBadgeColor = (role: string | null) => {
    switch (role) {
      case 'admin': return 'bg-red-100 text-red-700';
      case 'host': return 'bg-purple-100 text-purple-700';
      case 'driver': return 'bg-blue-100 text-blue-700';
      default: return 'bg-gray-100 text-gray-700';
    }
  };

  const getRoleIcon = (role: string | null) => {
    switch (role) {
      case 'admin': return <ShieldCheck className="w-4 h-4" />;
      case 'host': return <Building className="w-4 h-4" />;
      case 'driver': return <Car className="w-4 h-4" />;
      default: return <Users className="w-4 h-4" />;
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Role Managed Accounts</h2>
          <p className="text-sm text-gray-500">Assign and manage user roles across the platform</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
        <Card className="p-4 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Users</p>
          <p className="text-2xl font-black text-gray-900">{data?.stats.total || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Admins</p>
          <p className="text-2xl font-black text-red-700">{data?.stats.admins || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-purple-50 rounded-2xl">
          <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Hosts</p>
          <p className="text-2xl font-black text-purple-700">{data?.stats.hosts || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Drivers</p>
          <p className="text-2xl font-black text-blue-700">{data?.stats.drivers || 0}</p>
        </Card>
        <Card className="p-4 border-none shadow-sm bg-gray-50 rounded-2xl">
          <p className="text-[10px] font-black text-gray-600 uppercase tracking-widest">Clients</p>
          <p className="text-2xl font-black text-gray-700">{data?.stats.clients || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-2xl bg-white">
        <CardHeader className="flex flex-row items-center justify-between gap-4 flex-wrap">
          <CardTitle className="text-lg font-black">All Users</CardTitle>
          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search users..." 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-[200px] rounded-xl"
                data-testid="input-search-users"
              />
            </div>
            <Select value={roleFilter} onValueChange={setRoleFilter}>
              <SelectTrigger className="w-[130px] rounded-xl" data-testid="select-role-filter">
                <SelectValue placeholder="All roles" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Roles</SelectItem>
                <SelectItem value="admin">Admins</SelectItem>
                <SelectItem value="host">Hosts</SelectItem>
                <SelectItem value="driver">Drivers</SelectItem>
                <SelectItem value="client">Clients</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredUsers.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No users found</p>
                <p className="text-sm">Try adjusting your search or filters</p>
              </div>
            ) : (
              filteredUsers.map((user) => (
                <div 
                  key={user.id} 
                  className="p-4 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all flex flex-col md:flex-row md:items-center justify-between gap-4"
                  data-testid={`user-row-${user.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#ff7e29] to-[#ff9a5a] flex items-center justify-center text-white font-bold">
                      {user.firstName?.[0] || user.email?.[0]?.toUpperCase() || '?'}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">
                        {user.firstName && user.lastName 
                          ? `${user.firstName} ${user.lastName}` 
                          : user.email || 'Unknown User'}
                      </p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>{user.email || 'No email'}</span>
                        <span>•</span>
                        <span className="capitalize">{user.authProvider || 'local'}</span>
                        <span>•</span>
                        <span>{user.createdAt ? new Date(user.createdAt).toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <Badge className={`${getRoleBadgeColor(user.role)} border-none font-bold`}>
                      {getRoleIcon(user.role)}
                      <span className="ml-1 capitalize">{user.role || 'client'}</span>
                    </Badge>
                    <Select 
                      value={user.role || 'client'}
                      onValueChange={(role) => updateRoleMutation.mutate({ userId: user.id, role })}
                      disabled={updateRoleMutation.isPending}
                    >
                      <SelectTrigger 
                        className="w-[130px] h-9 rounded-xl text-xs" 
                        data-testid={`select-role-${user.id}`}
                      >
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="client">Client</SelectItem>
                        <SelectItem value="driver">Driver</SelectItem>
                        <SelectItem value="host">Host</SelectItem>
                        <SelectItem value="admin">Admin</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast()
  const [, setLocation] = useLocation()
  const queryClient = useQueryClient()

  const { data: analytics, isLoading: analyticsLoading, refetch: refetchAnalytics } = useQuery<Analytics>({
    queryKey: ['admin-analytics'],
    queryFn: async () => {
      const res = await fetch('/api/admin/analytics');
      if (!res.ok) throw new Error('Failed to fetch analytics');
      return res.json();
    }
  });

  const { data: pendingExperienceCount = 0 } = useQuery<number>({
    queryKey: ['admin-pending-experience-count'],
    queryFn: async () => {
      const res = await fetch('/api/admin/experiences/pending');
      if (!res.ok) return 0;
      const data = await res.json();
      return Array.isArray(data) ? data.length : 0;
    }
  });

  const notificationCounts: Record<string, number> = {
    'experience-approvals': pendingExperienceCount,
    'transfers': analytics?.pendingTransfers || 0,
    'profile-requests': 0,
    'disputes': 0,
    'moderation': 0,
  };

  const handleSystemRefresh = () => {
    refetchAnalytics();
    queryClient.invalidateQueries({ queryKey: ['admin-transfers'] });
    queryClient.invalidateQueries({ queryKey: ['admin-drivers'] });
    toast({
      title: "System Refreshing",
      description: "All system data is being synchronized...",
    })
  }

  const handleExportReports = () => {
    toast({
      title: "Exporting Reports",
      description: "Generating PDF reports for download...",
    })
  }

  const stats = [
    { label: "Total Bookings", value: analytics?.bookings.total.toString() || "0", change: `${analytics?.pendingTransfers || 0} pending`, icon: Car, color: "text-[#ff7e29]" },
    { label: "Total Revenue", value: `$${((analytics?.revenue.total || 0) / 100).toLocaleString()}`, change: "All platforms", icon: DollarSign, color: "text-green-500" },
    { label: "Active Drivers", value: analytics?.drivers.toString() || "0", change: "Verified", icon: Users, color: "text-blue-500" },
    { label: "Contact Messages", value: analytics?.contactMessages.toString() || "0", change: "Unread", icon: MessageSquare, color: "text-purple-500" },
  ]

  const revenueData = [
    { name: 'Transfers', value: analytics?.revenue.transfers || 0, color: '#ff7e29' },
    { name: 'Safaris', value: analytics?.revenue.safaris || 0, color: '#3b82f6' },
    { name: 'Experiences', value: analytics?.revenue.experiences || 0, color: '#10b981' },
  ];

  const menuItems = [
    { group: "Operations", items: [
      { icon: LayoutDashboard, label: "Overview", value: "overview" },
      { icon: Car, label: "Incoming Transfers", value: "transfers" },
      { icon: MapPin, label: "Driver Tracking", value: "driver-tracking" },
      { icon: Radio, label: "Live Monitoring", value: "streams" },
      { icon: Video, label: "Virtual Experiences", value: "virtual-experiences" },
      { icon: Users, label: "Partner Management", value: "partners" },
      { icon: ShieldCheck, label: "Fleet & Verification", value: "fleet", link: "/admin/fleet" },
      { icon: DollarSign, label: "Commissions", value: "commissions", link: "/admin/commissions" },
      { icon: Users, label: "Referral System", value: "referrals" },
      { icon: Star, label: "Loyalty Points", value: "loyalty" },
      { icon: Car, label: "Vehicle Types", value: "vehicle-types" },
    ]},
    { group: "Client Portal", items: [
      { icon: User, label: "All Bookings", value: "client-bookings" },
      { icon: History, label: "Booking History", value: "client-history" },
      { icon: Play, label: "Virtual Passes", value: "virtual-passes" },
    ]},
    { group: "Marketplace", items: [
      { icon: Map, label: "Safari CMS", value: "safaris", link: "/admin/safari-cms" },
      { icon: Globe, label: "Experiences CMS", value: "experiences", link: "/admin/experiences-cms" },
    ]},
    { group: "Users & Safety", items: [
      { icon: Users, label: "Directory", value: "users" },
      { icon: UserCheck, label: "Host Verification", value: "host-verification" },
      { icon: CheckCircle2, label: "Experience Verification", value: "experience-verification" },
      { icon: Car, label: "Driver Verification", value: "driver-verification" },
      { icon: AlertCircle, label: "Profile Requests", value: "profile-requests" },
      { icon: Star, label: "Experience Approvals", value: "experience-approvals" },
      { icon: Flag, label: "Moderation", value: "moderation" },
      { icon: Gavel, label: "Disputes", value: "disputes" },
    ]},
    { group: "Financials", items: [
      { icon: CreditCard, label: "Subscriptions", value: "subscriptions" },
      { icon: DollarSign, label: "Payments", value: "payments" },
      { icon: TrendingUp, label: "Analytics", value: "analytics" },
    ]},
    { group: "System", items: [
      { icon: Settings, label: "Config", value: "settings" },
      { icon: Database, label: "System Health", value: "health" },
      { icon: Key, label: "API Management", value: "api-keys" },
      { icon: Gem, label: "Paid Placements", value: "placements" },
    ]}
  ]

  return (
    <div className="min-h-screen bg-[#f8f9fa]">
      <Navbar />

      <div className="pt-28 pb-16 px-6">
        <div className="max-w-[1600px] mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="text-3xl font-black text-gray-900 flex items-center gap-3">
                <Shield className="w-8 h-8 text-[#ff7e29]" /> Jambo Xpress Admin <Badge variant="outline" className="ml-2 bg-white text-[10px] font-bold">V2.4.0</Badge>
              </h1>
              <p className="text-sm text-gray-500 font-medium mt-1">Unified Operating System for East African Tourism</p>
            </motion.div>
            <div className="flex gap-3">
              <Button onClick={handleExportReports} variant="outline" className="h-10 rounded-xl bg-white border-gray-200 text-sm font-bold">
                <Download className="w-4 h-4 mr-2" /> Export Reports
              </Button>
              <Button onClick={handleSystemRefresh} className="h-10 rounded-xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-sm font-bold">
                <RefreshCw className="w-4 h-4 mr-2" /> System Refresh
              </Button>
            </div>
          </div>

          <div className="flex flex-col lg:flex-row gap-10">
            <aside className="w-full lg:w-72 shrink-0">
              <div className="sticky top-28 space-y-8 bg-white p-6 rounded-[2rem] shadow-sm border border-gray-100">
                {menuItems.map((group, idx) => (
                  <div key={idx} className="space-y-2">
                    <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest ml-4 mb-3">{group.group}</p>
                    {group.items.map((item) => (
                      item.link ? (
                        <Link key={item.value} href={item.link}>
                          <button
                            className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                          >
                            <item.icon className="w-4 h-4 text-gray-400" />
                            <span className="text-sm">{item.label}</span>
                          </button>
                        </Link>
                      ) : (
                        <button
                          key={item.value}
                          onClick={() => setActiveTab(item.value)}
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all relative ${
                            activeTab === item.value 
                              ? "bg-[#ff7e29]/10 text-[#ff7e29] font-bold" 
                              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                          }`}
                        >
                          <item.icon className={`w-4 h-4 ${activeTab === item.value ? "text-[#ff7e29]" : "text-gray-400"}`} />
                          <span className="text-sm">{item.label}</span>
                          {notificationCounts[item.value] > 0 && (
                            <span className="ml-auto flex items-center justify-center min-w-5 h-5 px-1.5 text-[10px] font-bold bg-red-500 text-white rounded-full">
                              {notificationCounts[item.value]}
                            </span>
                          )}
                        </button>
                      )
                    ))}
                  </div>
                ))}
                
                <div className="pt-4 mt-4 border-t border-gray-100">
                  <button
                    onClick={() => window.location.href = "/api/logout"}
                    className="w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-red-500 hover:bg-red-50 transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    <span className="text-sm font-medium">Sign Out</span>
                  </button>
                </div>
              </div>
            </aside>

            <main className="flex-1 min-w-0">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "overview" && <OverviewTab stats={stats} revenueData={revenueData} analytics={analytics} loading={analyticsLoading} />}
                  {activeTab === "streams" && <LiveMonitoringTab />}
                  {activeTab === "monitoring" && <LiveMonitoringTab />}
                  {activeTab === "virtual-experiences" && <VirtualExperiencesMonitoringTab />}
                  {activeTab === "users" && <UserManagementTab />}
                  {activeTab === "transfers" && <TransferManagementTab />}
                  {activeTab === "driver-tracking" && <DriverTrackingTab />}
                  {activeTab === "profile-requests" && <ProfileRequestsTab />}
                  {activeTab === "experience-approvals" && <ExperienceApprovalsTab />}
                  {activeTab === "moderation" && <ModerationTab />}
                  {activeTab === "disputes" && <DisputeResolutionTab />}
                  {activeTab === "subscriptions" && <SubscriptionsManagementTab />}
                  {activeTab === "fleet" && <FleetManagementTab />}
                  {activeTab === "payments" && <PaymentsTab analytics={analytics} />}
                  {activeTab === "analytics" && <AnalyticsTab analytics={analytics} loading={analyticsLoading} />}
                  {activeTab === "partners" && <PartnerManagementTab />}
                  {activeTab === "roles" && <RoleManagementTab />}
                  {activeTab === "settings" && <SettingsTab />}
                  {activeTab === "health" && <SystemHealthTab />}
                  {activeTab === "client-bookings" && <ClientBookingsTab />}
                  {activeTab === "client-history" && <ClientHistoryTab />}
                  {activeTab === "virtual-passes" && <VirtualPassesTab />}
                  {activeTab === "referrals" && <ReferralSystemTab />}
                  {activeTab === "loyalty" && <LoyaltyPointsTab />}
                  {activeTab === "vehicle-types" && <VehicleTypesTab />}
                  {activeTab === "api-keys" && <ApiManagementTab />}
                  {activeTab === "placements" && <PaidPlacementsTab />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

function TransferManagementTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const { data: transfers } = useQuery<TransferBooking[]>({
    queryKey: ['admin-transfers-active'],
    queryFn: async () => {
      const res = await fetch('/api/admin/transfers/active');
      if (!res.ok) throw new Error('Failed to fetch transfers');
      return res.json();
    }
  });

  const endTripMutation = useMutation({
    mutationFn: async (tripId: string) => {
      const res = await fetch(`/api/admin/transfers/${tripId}/end`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to end trip');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-transfers-active'] });
      toast({ title: "Trip Ended", description: "The trip has been terminated by admin." });
    }
  });

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
        <h2 className="text-2xl font-black text-gray-900 mb-6">Active Transfers</h2>
        <div className="space-y-4">
          {transfers?.filter(t => t.status === 'in_progress').map(t => (
            <div key={t.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
                  <Car className="w-6 h-6 text-[#ff7e29]" />
                </div>
                <div>
                  <p className="font-bold text-sm">{t.pickup} → {t.dropoff}</p>
                  <p className="text-xs text-gray-500">Driver: {t.driverName || 'Unassigned'}</p>
                </div>
              </div>
              <Button 
                variant="destructive" 
                size="sm" 
                className="rounded-xl font-bold"
                onClick={() => endTripMutation.mutate(t.id)}
              >
                End Trip Remotely
              </Button>
            </div>
          ))}
          {(!transfers || transfers.filter(t => t.status === 'in_progress').length === 0) && (
            <p className="text-gray-500 text-center py-8">No active transfers at the moment</p>
          )}
        </div>
      </Card>
    </div>
  )
}

interface DriverInfo {
  id: string;
  name: string;
  phone: string;
  vehicleType: string;
  vehiclePlate: string;
  city: string;
  status: string;
  verified: boolean;
  rating: string;
  totalTrips: number;
  currentTrip?: {
    id: string;
    pickup: string;
    dropoff: string;
    status: string;
  };
}

function DriverTrackingTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedDriver, setSelectedDriver] = useState<DriverInfo | null>(null);

  const { data: drivers, isLoading } = useQuery<DriverInfo[]>({
    queryKey: ['admin-drivers-tracking'],
    queryFn: async () => {
      const res = await fetch('/api/admin/drivers/tracking');
      if (!res.ok) throw new Error('Failed to fetch drivers');
      return res.json();
    },
    refetchInterval: 10000
  });

  const { data: pendingBookings } = useQuery<any[]>({
    queryKey: ['admin-pending-bookings'],
    queryFn: async () => {
      const res = await fetch('/api/admin/bookings/unassigned');
      if (!res.ok) throw new Error('Failed to fetch bookings');
      return res.json();
    }
  });

  const assignDriverMutation = useMutation({
    mutationFn: async ({ bookingId, driverId, type }: { bookingId: string; driverId: string; type: 'transfer' | 'experience' }) => {
      const res = await fetch(`/api/admin/bookings/${bookingId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ driverId, type })
      });
      if (!res.ok) throw new Error('Failed to assign driver');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-drivers-tracking'] });
      queryClient.invalidateQueries({ queryKey: ['admin-pending-bookings'] });
      toast({ title: "Driver Assigned", description: "The booking has been assigned to the driver." });
    }
  });

  const onlineDrivers = drivers?.filter(d => d.status === 'online' || d.status === 'available') || [];
  const busyDrivers = drivers?.filter(d => d.status === 'busy' || d.status === 'on_trip') || [];
  const offlineDrivers = drivers?.filter(d => d.status === 'offline') || [];

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Driver Tracking</h2>
          <p className="text-sm text-gray-500">Monitor driver locations and manage assignments</p>
        </div>
        <div className="flex gap-4">
          <Badge className="bg-green-100 text-green-700 px-4 py-2">{onlineDrivers.length} Online</Badge>
          <Badge className="bg-orange-100 text-orange-700 px-4 py-2">{busyDrivers.length} On Trip</Badge>
          <Badge className="bg-gray-100 text-gray-700 px-4 py-2">{offlineDrivers.length} Offline</Badge>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 border-none shadow-sm rounded-2xl bg-white p-6">
          <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
            <MapPin className="w-5 h-5 text-[#ff7e29]" /> Driver Map View
          </h3>
          <div className="relative bg-gradient-to-br from-blue-50 to-green-50 rounded-xl h-[400px] overflow-hidden">
            <div className="absolute inset-0 opacity-20">
              <svg className="w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                <path d="M0,50 Q25,30 50,50 T100,50" stroke="#3b82f6" fill="none" strokeWidth="0.5"/>
                <path d="M20,0 L20,100" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M40,0 L40,100" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M60,0 L60,100" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M80,0 L80,100" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M0,20 L100,20" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M0,40 L100,40" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M0,60 L100,60" stroke="#e5e7eb" strokeWidth="0.2"/>
                <path d="M0,80 L100,80" stroke="#e5e7eb" strokeWidth="0.2"/>
              </svg>
            </div>
            <div className="absolute top-4 left-4 bg-white/90 backdrop-blur rounded-lg p-2 text-xs font-medium text-gray-600">
              Nairobi Metropolitan Area
            </div>
            {isLoading ? (
              <div className="flex items-center justify-center h-full">
                <RefreshCw className="w-8 h-8 text-gray-400 animate-spin" />
              </div>
            ) : (
              <div className="absolute inset-0 p-8">
                {onlineDrivers.map((driver, i) => (
                  <div 
                    key={driver.id}
                    onClick={() => setSelectedDriver(driver)}
                    className={`absolute cursor-pointer transition-transform hover:scale-110 ${selectedDriver?.id === driver.id ? 'z-20' : 'z-10'}`}
                    style={{ 
                      left: `${15 + (i * 18) % 70}%`, 
                      top: `${20 + (i * 23) % 60}%` 
                    }}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white">
                        <Car className="w-5 h-5" />
                      </div>
                      <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-400 rounded-full border-2 border-white animate-pulse" />
                    </div>
                  </div>
                ))}
                {busyDrivers.map((driver, i) => (
                  <div 
                    key={driver.id}
                    onClick={() => setSelectedDriver(driver)}
                    className={`absolute cursor-pointer transition-transform hover:scale-110 ${selectedDriver?.id === driver.id ? 'z-20' : 'z-10'}`}
                    style={{ 
                      left: `${25 + (i * 22) % 50}%`, 
                      top: `${35 + (i * 19) % 45}%` 
                    }}
                  >
                    <div className="relative">
                      <div className="w-10 h-10 bg-orange-500 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-lg border-2 border-white">
                        <Car className="w-5 h-5" />
                      </div>
                      <div className="absolute -top-2 -right-2 bg-orange-600 text-white text-[8px] px-1 rounded font-bold">TRIP</div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </Card>

        <Card className="border-none shadow-sm rounded-2xl bg-white p-6">
          <h3 className="font-bold text-lg mb-4">Driver Details</h3>
          {selectedDriver ? (
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center text-white font-bold ${
                  selectedDriver.status === 'online' || selectedDriver.status === 'available' ? 'bg-green-500' : 
                  selectedDriver.status === 'busy' || selectedDriver.status === 'on_trip' ? 'bg-orange-500' : 'bg-gray-400'
                }`}>
                  {selectedDriver.name.split(' ').map(n => n[0]).join('')}
                </div>
                <div>
                  <p className="font-bold">{selectedDriver.name}</p>
                  <Badge className={`text-xs ${
                    selectedDriver.status === 'online' || selectedDriver.status === 'available' ? 'bg-green-100 text-green-700' : 
                    selectedDriver.status === 'busy' || selectedDriver.status === 'on_trip' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                  }`}>
                    {selectedDriver.status}
                  </Badge>
                </div>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-500">Phone</span><span className="font-medium">{selectedDriver.phone}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Vehicle</span><span className="font-medium">{selectedDriver.vehicleType}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Plate</span><span className="font-medium">{selectedDriver.vehiclePlate}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Rating</span><span className="font-medium">{selectedDriver.rating} ⭐</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Total Trips</span><span className="font-medium">{selectedDriver.totalTrips}</span></div>
              </div>
              {selectedDriver.currentTrip && (
                <div className="mt-4 p-3 bg-orange-50 rounded-xl">
                  <p className="text-xs font-bold text-orange-700 mb-2">Current Trip</p>
                  <p className="text-sm"><MapPin className="w-3 h-3 inline text-green-500" /> {selectedDriver.currentTrip.pickup}</p>
                  <p className="text-sm"><MapPin className="w-3 h-3 inline text-red-500" /> {selectedDriver.currentTrip.dropoff}</p>
                </div>
              )}
            </div>
          ) : (
            <div className="text-center py-12 text-gray-400">
              <Car className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">Select a driver on the map to view details</p>
            </div>
          )}
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-2xl bg-white p-6">
        <h3 className="font-bold text-lg mb-4 flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-blue-600" /> Manual Driver Assignment
        </h3>
        <div className="space-y-4">
          {pendingBookings && pendingBookings.length > 0 ? (
            pendingBookings.map((booking: any) => (
              <div key={booking.id} className="p-4 bg-gray-50 rounded-xl flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline" className="text-xs">{booking.type}</Badge>
                    <Badge className="bg-yellow-100 text-yellow-700 text-xs">Unassigned</Badge>
                  </div>
                  <p className="text-sm"><MapPin className="w-3 h-3 inline text-green-500" /> {booking.pickup}</p>
                  <p className="text-sm"><MapPin className="w-3 h-3 inline text-red-500" /> {booking.dropoff}</p>
                  <p className="text-xs text-gray-500 mt-1">{booking.date} at {booking.time}</p>
                </div>
                <div className="flex items-center gap-2">
                  <select 
                    className="text-sm border rounded-lg px-3 py-2"
                    onChange={(e) => {
                      if (e.target.value) {
                        assignDriverMutation.mutate({ bookingId: booking.id, driverId: e.target.value, type: booking.type });
                      }
                    }}
                  >
                    <option value="">Assign Driver...</option>
                    {onlineDrivers.map(driver => (
                      <option key={driver.id} value={driver.id}>{driver.name} - {driver.vehicleType}</option>
                    ))}
                  </select>
                </div>
              </div>
            ))
          ) : (
            <div className="text-center py-8 text-gray-400">
              <CheckCircle className="w-12 h-12 mx-auto mb-3 opacity-50" />
              <p className="text-sm">All bookings have been assigned to drivers</p>
            </div>
          )}
        </div>
      </Card>

      <Card className="border-none shadow-sm rounded-2xl bg-white p-6">
        <h3 className="font-bold text-lg mb-4">All Drivers</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b">
                <th className="text-left py-3 px-4 font-bold text-gray-600">Driver</th>
                <th className="text-left py-3 px-4 font-bold text-gray-600">Vehicle</th>
                <th className="text-left py-3 px-4 font-bold text-gray-600">City</th>
                <th className="text-left py-3 px-4 font-bold text-gray-600">Status</th>
                <th className="text-left py-3 px-4 font-bold text-gray-600">Rating</th>
                <th className="text-left py-3 px-4 font-bold text-gray-600">Trips</th>
              </tr>
            </thead>
            <tbody>
              {drivers?.map(driver => (
                <tr key={driver.id} className="border-b hover:bg-gray-50 cursor-pointer" onClick={() => setSelectedDriver(driver)}>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center text-white text-xs font-bold ${
                        driver.status === 'online' || driver.status === 'available' ? 'bg-green-500' : 
                        driver.status === 'busy' || driver.status === 'on_trip' ? 'bg-orange-500' : 'bg-gray-400'
                      }`}>
                        {driver.name.split(' ').map(n => n[0]).join('').slice(0,2)}
                      </div>
                      <span className="font-medium">{driver.name}</span>
                    </div>
                  </td>
                  <td className="py-3 px-4">{driver.vehicleType} ({driver.vehiclePlate})</td>
                  <td className="py-3 px-4">{driver.city}</td>
                  <td className="py-3 px-4">
                    <Badge className={`text-xs ${
                      driver.status === 'online' || driver.status === 'available' ? 'bg-green-100 text-green-700' : 
                      driver.status === 'busy' || driver.status === 'on_trip' ? 'bg-orange-100 text-orange-700' : 'bg-gray-100 text-gray-600'
                    }`}>
                      {driver.status}
                    </Badge>
                  </td>
                  <td className="py-3 px-4">{driver.rating} ⭐</td>
                  <td className="py-3 px-4">{driver.totalTrips}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
}

function ExperienceVerificationTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  
  const { data: experiences, isLoading } = useQuery<any[]>({
    queryKey: ['admin-experiences-pending'],
    queryFn: async () => {
      const res = await fetch('/api/admin/experiences/pending');
      if (!res.ok) throw new Error('Failed to fetch pending experiences');
      return res.json();
    }
  });

  const verifyMutation = useMutation({
    mutationFn: async ({ id, status }: { id: string, status: string }) => {
      const res = await fetch(`/api/admin/experiences/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error('Verification failed');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-experiences-pending'] });
      toast({ title: "Update Successful", description: "Experience status has been updated." });
    }
  });

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Experience Verification</h2>
          <p className="text-sm text-gray-500 font-medium">Review and approve host-submitted physical experiences</p>
        </div>
        <Badge className="bg-orange-100 text-[#ff7e29] border-none font-black px-4 py-1.5 rounded-full">
          {experiences?.length || 0} PENDING
        </Badge>
      </div>

      <div className="space-y-4">
        {isLoading ? (
          <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>
        ) : experiences?.length === 0 ? (
          <div className="text-center py-10 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-100">
            <CheckCircle className="w-12 h-12 text-gray-300 mx-auto mb-3" />
            <p className="text-gray-400 font-bold">No pending experiences to verify</p>
          </div>
        ) : (
          experiences?.map((exp) => (
            <div key={exp.id} className="p-6 rounded-2xl border border-gray-100 hover:border-[#ff7e29]/30 transition-all bg-white shadow-sm">
                    <div className="flex flex-col md:flex-row justify-between gap-6">
                <div className="flex gap-4">
                  <div className="w-20 h-20 rounded-xl bg-gray-100 overflow-hidden flex-shrink-0">
                    {exp.thumbnailUrl ? (
                      <img src={exp.thumbnailUrl} className="w-full h-full object-cover" alt="" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-gray-400">
                        <MapPin className="w-8 h-8" />
                      </div>
                    )}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black text-gray-900 text-lg">{exp.title}</h3>
                      {exp.isPromoted && <Badge className="bg-purple-100 text-purple-700 border-none text-[10px] font-black tracking-widest uppercase">PROMOTED</Badge>}
                    </div>
                    <p className="text-sm text-gray-500 font-medium mb-2">{exp.location}</p>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-[10px] font-black uppercase tracking-widest bg-gray-50">Host ID: {exp.hostId.slice(0, 8)}</Badge>
                      <Badge className="bg-green-50 text-green-700 border-none text-[10px] font-black tracking-widest uppercase">KES {exp.priceUsd.toLocaleString()}</Badge>
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Button 
                    onClick={() => verifyMutation.mutate({ id: exp.id, status: 'approved' })}
                    className="bg-green-500 hover:bg-green-600 text-white rounded-xl h-11 px-6 font-bold shadow-lg shadow-green-100"
                    disabled={verifyMutation.isPending}
                  >
                    <Check className="w-4 h-4 mr-2" /> Approve
                  </Button>
                  <Button 
                    onClick={() => verifyMutation.mutate({ id: exp.id, status: 'rejected' })}
                    variant="outline"
                    className="border-red-100 text-red-500 hover:bg-red-50 rounded-xl h-11 px-6 font-bold"
                    disabled={verifyMutation.isPending}
                  >
                    <X className="w-4 h-4 mr-2" /> Reject
                  </Button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </Card>
  )
}

interface ReferralData {
  referrals: any[];
  userCodes: any[];
  settings: any;
  stats: {
    totalReferrals: number;
    pendingReferrals: number;
    completedReferrals: number;
    totalRewardsGiven: number;
  };
}

function ReferralSystemTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  
  const { data, isLoading } = useQuery<ReferralData>({
    queryKey: ['admin-referrals'],
    queryFn: async () => {
      const res = await fetch('/api/admin/referrals');
      if (!res.ok) throw new Error('Failed to fetch referrals');
      return res.json();
    }
  });

  const [editingSettings, setEditingSettings] = useState(false);
  const [referrerReward, setReferrerReward] = useState(500);
  const [referredReward, setReferredReward] = useState(250);
  const [expiryDays, setExpiryDays] = useState(30);
  const [isActive, setIsActive] = useState(true);

  const updateSettingsMutation = useMutation({
    mutationFn: async (settings: any) => {
      const res = await fetch('/api/admin/referral-settings', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(settings)
      });
      if (!res.ok) throw new Error('Failed to update settings');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Settings Updated", description: "Referral settings have been saved" });
      queryClient.invalidateQueries({ queryKey: ['admin-referrals'] });
      setEditingSettings(false);
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Referrals</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats.totalReferrals || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats.pendingReferrals || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Completed</p>
          <p className="text-3xl font-black text-green-700">{data?.stats.completedReferrals || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Rewards Given</p>
          <p className="text-3xl font-black text-blue-700">{data?.stats.totalRewardsGiven || 0} pts</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black flex items-center gap-2">
                <Settings className="w-5 h-5 text-[#ff7e29]" /> Referral Settings
              </CardTitle>
              <p className="text-xs text-gray-400 font-medium">Configure referral rewards and rules</p>
            </div>
            <Button 
              variant="outline" 
              size="sm"
              onClick={() => setEditingSettings(!editingSettings)}
              data-testid="button-edit-referral-settings"
            >
              {editingSettings ? 'Cancel' : 'Edit'}
            </Button>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-bold text-gray-500">Referrer Reward (Points)</Label>
                {editingSettings ? (
                  <Input 
                    type="number" 
                    value={referrerReward}
                    onChange={(e) => setReferrerReward(parseInt(e.target.value))}
                    className="mt-1"
                    data-testid="input-referrer-reward"
                  />
                ) : (
                  <p className="text-2xl font-black text-[#ff7e29]">{data?.settings?.referrerReward || 500}</p>
                )}
              </div>
              <div>
                <Label className="text-xs font-bold text-gray-500">Referred Reward (Points)</Label>
                {editingSettings ? (
                  <Input 
                    type="number" 
                    value={referredReward}
                    onChange={(e) => setReferredReward(parseInt(e.target.value))}
                    className="mt-1"
                    data-testid="input-referred-reward"
                  />
                ) : (
                  <p className="text-2xl font-black text-blue-600">{data?.settings?.referredReward || 250}</p>
                )}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label className="text-xs font-bold text-gray-500">Expiry (Days)</Label>
                {editingSettings ? (
                  <Input 
                    type="number" 
                    value={expiryDays}
                    onChange={(e) => setExpiryDays(parseInt(e.target.value))}
                    className="mt-1"
                    data-testid="input-expiry-days"
                  />
                ) : (
                  <p className="text-lg font-bold text-gray-700">{data?.settings?.expiryDays || 30} days</p>
                )}
              </div>
              <div>
                <Label className="text-xs font-bold text-gray-500">Status</Label>
                <Badge className={`mt-1 ${data?.settings?.isActive !== false ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                  {data?.settings?.isActive !== false ? 'ACTIVE' : 'DISABLED'}
                </Badge>
              </div>
            </div>
            {editingSettings && (
              <Button 
                className="w-full bg-[#ff7e29]"
                onClick={() => updateSettingsMutation.mutate({ referrerReward, referredReward, expiryDays, isActive })}
                disabled={updateSettingsMutation.isPending}
                data-testid="button-save-referral-settings"
              >
                {updateSettingsMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Save Settings
              </Button>
            )}
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <Users className="w-5 h-5 text-blue-600" /> Top Referrers
            </CardTitle>
            <p className="text-xs text-gray-400 font-medium">Users with the most successful referrals</p>
          </CardHeader>
          <CardContent>
            {(!data?.userCodes || data.userCodes.length === 0) ? (
              <div className="py-8 text-center text-gray-500">
                <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Referrers Yet</p>
                <p className="text-sm">User referral codes will appear here</p>
              </div>
            ) : (
              <div className="space-y-3 max-h-[300px] overflow-y-auto">
                {data.userCodes.slice(0, 10).map((code, i) => (
                  <div key={code.id} className="flex items-center justify-between p-3 rounded-xl bg-gray-50">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-[#ff7e29] text-white flex items-center justify-center font-black text-sm">
                        {i + 1}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 text-sm">{code.referralCode}</p>
                        <p className="text-xs text-gray-500">User: {code.userId.slice(0, 8)}...</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-black text-[#ff7e29]">{code.successfulReferrals || 0}</p>
                      <p className="text-xs text-gray-500">successful</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black">Recent Referrals</CardTitle>
          <p className="text-xs text-gray-400 font-medium">All referral activity</p>
        </CardHeader>
        <CardContent>
          {(!data?.referrals || data.referrals.length === 0) ? (
            <div className="py-12 text-center text-gray-500">
              <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="font-bold">No Referrals Yet</p>
              <p className="text-sm">Referrals will appear here when users start referring others</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Code</th>
                    <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Referrer</th>
                    <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Status</th>
                    <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Reward</th>
                    <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {data.referrals.map((ref) => (
                    <tr key={ref.id} className="hover:bg-gray-50">
                      <td className="px-4 py-3 font-bold text-sm">{ref.referralCode}</td>
                      <td className="px-4 py-3 text-sm text-gray-600">{ref.referrerId.slice(0, 8)}...</td>
                      <td className="px-4 py-3">
                        <Badge className={`text-xs ${
                          ref.status === 'completed' ? 'bg-green-100 text-green-700' :
                          ref.status === 'signed_up' ? 'bg-blue-100 text-blue-700' :
                          ref.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                          'bg-gray-100 text-gray-700'
                        }`}>
                          {ref.status}
                        </Badge>
                      </td>
                      <td className="px-4 py-3 font-bold text-[#ff7e29]">{ref.rewardAmount || 0} pts</td>
                      <td className="px-4 py-3 text-sm text-gray-500">
                        {ref.createdAt ? new Date(ref.createdAt).toLocaleDateString() : 'N/A'}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}

interface LoyaltyData {
  members: any[];
  rewards: any[];
  transactions: any[];
  settings: any;
  stats: {
    totalUsers: number;
    totalPointsInCirculation: number;
    totalPointsEverEarned: number;
    bronzeMembers: number;
    silverMembers: number;
    goldMembers: number;
    platinumMembers: number;
  };
}

function LoyaltyPointsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTab, setSelectedTab] = useState<'overview' | 'members' | 'rewards' | 'settings'>('overview');
  const [awardUserId, setAwardUserId] = useState('');
  const [awardPoints, setAwardPoints] = useState(0);
  const [awardDescription, setAwardDescription] = useState('');

  const { data, isLoading } = useQuery<LoyaltyData>({
    queryKey: ['admin-loyalty'],
    queryFn: async () => {
      const res = await fetch('/api/admin/loyalty');
      if (!res.ok) throw new Error('Failed to fetch loyalty data');
      return res.json();
    }
  });

  const awardPointsMutation = useMutation({
    mutationFn: async (payload: { userId: string; points: number; description: string }) => {
      const res = await fetch('/api/admin/loyalty/award-points', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error('Failed to award points');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Points Awarded", description: `${awardPoints} points awarded successfully` });
      queryClient.invalidateQueries({ queryKey: ['admin-loyalty'] });
      setAwardUserId('');
      setAwardPoints(0);
      setAwardDescription('');
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  const tierColors: Record<string, string> = {
    bronze: 'bg-amber-100 text-amber-700',
    silver: 'bg-gray-200 text-gray-700',
    gold: 'bg-yellow-100 text-yellow-700',
    platinum: 'bg-purple-100 text-purple-700'
  };

  return (
    <div className="space-y-6">
      <div className="flex gap-2 mb-6">
        {(['overview', 'members', 'rewards', 'settings'] as const).map(tab => (
          <Button
            key={tab}
            variant={selectedTab === tab ? 'default' : 'outline'}
            className={selectedTab === tab ? 'bg-[#ff7e29]' : ''}
            onClick={() => setSelectedTab(tab)}
            data-testid={`button-loyalty-tab-${tab}`}
          >
            {tab.charAt(0).toUpperCase() + tab.slice(1)}
          </Button>
        ))}
      </div>

      {selectedTab === 'overview' && (
        <>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Members</p>
              <p className="text-3xl font-black text-gray-900">{data?.stats.totalUsers || 0}</p>
            </Card>
            <Card className="p-5 border-none shadow-sm bg-[#ff7e29]/10 rounded-2xl">
              <p className="text-[10px] font-black text-[#ff7e29] uppercase tracking-widest">Points In Circulation</p>
              <p className="text-3xl font-black text-[#ff7e29]">{(data?.stats.totalPointsInCirculation || 0).toLocaleString()}</p>
            </Card>
            <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
              <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Total Earned</p>
              <p className="text-3xl font-black text-green-700">{(data?.stats.totalPointsEverEarned || 0).toLocaleString()}</p>
            </Card>
            <Card className="p-5 border-none shadow-sm bg-purple-50 rounded-2xl">
              <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Platinum Members</p>
              <p className="text-3xl font-black text-purple-700">{data?.stats.platinumMembers || 0}</p>
            </Card>
          </div>

          <div className="grid lg:grid-cols-4 gap-4">
            <Card className="p-4 border-none shadow-sm bg-amber-50 rounded-xl text-center">
              <p className="text-xs font-black text-amber-600 uppercase">Bronze</p>
              <p className="text-2xl font-black text-amber-700">{data?.stats.bronzeMembers || 0}</p>
            </Card>
            <Card className="p-4 border-none shadow-sm bg-gray-100 rounded-xl text-center">
              <p className="text-xs font-black text-gray-600 uppercase">Silver</p>
              <p className="text-2xl font-black text-gray-700">{data?.stats.silverMembers || 0}</p>
            </Card>
            <Card className="p-4 border-none shadow-sm bg-yellow-50 rounded-xl text-center">
              <p className="text-xs font-black text-yellow-600 uppercase">Gold</p>
              <p className="text-2xl font-black text-yellow-700">{data?.stats.goldMembers || 0}</p>
            </Card>
            <Card className="p-4 border-none shadow-sm bg-purple-50 rounded-xl text-center">
              <p className="text-xs font-black text-purple-600 uppercase">Platinum</p>
              <p className="text-2xl font-black text-purple-700">{data?.stats.platinumMembers || 0}</p>
            </Card>
          </div>

          <Card className="border-none shadow-sm rounded-[2rem] bg-white">
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle className="text-xl font-black">Award Points</CardTitle>
                <p className="text-xs text-gray-400 font-medium">Manually award points to users</p>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid md:grid-cols-4 gap-4">
                <Input 
                  placeholder="User ID" 
                  value={awardUserId}
                  onChange={(e) => setAwardUserId(e.target.value)}
                  data-testid="input-award-user-id"
                />
                <Input 
                  type="number" 
                  placeholder="Points"
                  value={awardPoints || ''}
                  onChange={(e) => setAwardPoints(parseInt(e.target.value) || 0)}
                  data-testid="input-award-points"
                />
                <Input 
                  placeholder="Description"
                  value={awardDescription}
                  onChange={(e) => setAwardDescription(e.target.value)}
                  data-testid="input-award-description"
                />
                <Button 
                  className="bg-[#ff7e29]"
                  onClick={() => awardPointsMutation.mutate({ userId: awardUserId, points: awardPoints, description: awardDescription })}
                  disabled={!awardUserId || !awardPoints || awardPointsMutation.isPending}
                  data-testid="button-award-points"
                >
                  {awardPointsMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                  Award Points
                </Button>
              </div>
            </CardContent>
          </Card>
        </>
      )}

      {selectedTab === 'members' && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black">Loyalty Members</CardTitle>
            <p className="text-xs text-gray-400 font-medium">All users in the loyalty program</p>
          </CardHeader>
          <CardContent>
            {(!data?.members || data.members.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Star className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Members Yet</p>
                <p className="text-sm">Users will appear here when they join the loyalty program</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">User</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Points</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Lifetime</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Tier</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Last Activity</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {data.members.map((member) => (
                      <tr key={member.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-bold text-sm">{member.userId.slice(0, 12)}...</td>
                        <td className="px-4 py-3 font-black text-[#ff7e29]">{member.points.toLocaleString()}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">{member.lifetimePoints.toLocaleString()}</td>
                        <td className="px-4 py-3">
                          <Badge className={tierColors[member.tier || 'bronze']}>
                            {(member.tier || 'bronze').toUpperCase()}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-500">
                          {member.lastActivityAt ? new Date(member.lastActivityAt).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {selectedTab === 'rewards' && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle className="text-xl font-black">Rewards Catalog</CardTitle>
              <p className="text-xs text-gray-400 font-medium">Rewards users can redeem with points</p>
            </div>
            <Button className="bg-[#ff7e29]" data-testid="button-add-reward">
              <Plus className="w-4 h-4 mr-2" /> Add Reward
            </Button>
          </CardHeader>
          <CardContent>
            {(!data?.rewards || data.rewards.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Star className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Rewards Yet</p>
                <p className="text-sm">Create rewards for users to redeem</p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
                {data.rewards.map((reward) => (
                  <Card key={reward.id} className="border border-gray-100 rounded-xl p-4">
                    <div className="flex justify-between items-start mb-3">
                      <h3 className="font-bold text-gray-900">{reward.name}</h3>
                      <Badge className={reward.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                        {reward.isActive ? 'Active' : 'Inactive'}
                      </Badge>
                    </div>
                    <p className="text-sm text-gray-500 mb-3">{reward.description || 'No description'}</p>
                    <div className="flex justify-between items-center">
                      <span className="font-black text-[#ff7e29]">{reward.pointsCost.toLocaleString()} pts</span>
                      <span className="text-xs text-gray-400">Redeemed: {reward.redeemedCount || 0}</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </CardContent>
        </Card>
      )}

      {selectedTab === 'settings' && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
          <CardHeader>
            <CardTitle className="text-xl font-black">Loyalty Program Settings</CardTitle>
            <p className="text-xs text-gray-400 font-medium">Configure points earning rates and tier thresholds</p>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <Label className="text-xs font-bold text-gray-500">Points Per Dollar Spent</Label>
                <p className="text-2xl font-black text-[#ff7e29]">{data?.settings?.pointsPerDollar || 10}</p>
              </div>
              <div>
                <Label className="text-xs font-bold text-gray-500">Signup Bonus</Label>
                <p className="text-2xl font-black text-green-600">{data?.settings?.signupBonus || 100} pts</p>
              </div>
            </div>
            <div className="border-t pt-6">
              <Label className="text-xs font-bold text-gray-500 mb-4 block">Tier Thresholds (Lifetime Points)</Label>
              <div className="grid grid-cols-4 gap-4">
                <div className="p-4 rounded-xl bg-amber-50 text-center">
                  <p className="text-xs font-black text-amber-600">Bronze</p>
                  <p className="text-xl font-black text-amber-700">{data?.settings?.bronzeThreshold || 0}+</p>
                </div>
                <div className="p-4 rounded-xl bg-gray-100 text-center">
                  <p className="text-xs font-black text-gray-600">Silver</p>
                  <p className="text-xl font-black text-gray-700">{data?.settings?.silverThreshold || 1000}+</p>
                </div>
                <div className="p-4 rounded-xl bg-yellow-50 text-center">
                  <p className="text-xs font-black text-yellow-600">Gold</p>
                  <p className="text-xl font-black text-yellow-700">{data?.settings?.goldThreshold || 5000}+</p>
                </div>
                <div className="p-4 rounded-xl bg-purple-50 text-center">
                  <p className="text-xs font-black text-purple-600">Platinum</p>
                  <p className="text-xl font-black text-purple-700">{data?.settings?.platinumThreshold || 15000}+</p>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function VehicleTypesTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddDialog, setShowAddDialog] = useState(false);
  const [editingType, setEditingType] = useState<any>(null);
  const [uploadingImage, setUploadingImage] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageUrl, setImageUrl] = useState<string>('');

  const { data, isLoading } = useQuery<{ vehicleTypes: any[] }>({
    queryKey: ['admin-vehicle-types']
  });

  const handleImageUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setUploadingImage(true);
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
      setImageUrl(data.url);
      setImagePreview(data.url);
      toast({ title: "Image Uploaded", description: "Vehicle type image uploaded successfully." });
    } catch (error) {
      toast({ title: "Upload Failed", description: "Could not upload image. Please try again.", variant: "destructive" });
    } finally {
      setUploadingImage(false);
    }
  };

  const addMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/vehicle-types', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to add vehicle type');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicle-types'] });
      setShowAddDialog(false);
      toast({ title: "Success", description: "Vehicle type added successfully" });
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, ...data }: any) => {
      const res = await fetch(`/api/admin/vehicle-types/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicle-types'] });
      setEditingType(null);
      toast({ title: "Updated", description: "Vehicle type updated" });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/vehicle-types/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicle-types'] });
      toast({ title: "Deleted", description: "Vehicle type removed" });
    }
  });

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Vehicle Types</h2>
          <p className="text-sm text-gray-500">Manage vehicle categories and pricing</p>
        </div>
        <Dialog open={showAddDialog} onOpenChange={setShowAddDialog}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff7e29] rounded-xl font-bold" data-testid="button-add-vehicle-type">
              <Plus className="w-4 h-4 mr-2" /> Add Type
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add Vehicle Type</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              addMutation.mutate({
                name: formData.get('name'),
                description: formData.get('description'),
                basePrice: parseInt(formData.get('basePrice') as string || '0'),
                capacity: parseInt(formData.get('capacity') as string || '4'),
                luggageCapacity: parseInt(formData.get('luggageCapacity') as string || '2'),
                imageUrl: imageUrl,
              });
              setImageUrl('');
              setImagePreview(null);
            }} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input name="name" placeholder="Luxury Sedan" required data-testid="input-vehicle-type-name" />
                </div>
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input name="capacity" type="number" defaultValue="4" data-testid="input-vehicle-type-capacity" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea name="description" placeholder="Comfortable sedan for business travel" data-testid="input-vehicle-type-description" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Base Price (cents/km)</Label>
                  <Input name="basePrice" type="number" defaultValue="100" data-testid="input-vehicle-type-price" />
                </div>
                <div className="space-y-2">
                  <Label>Luggage Capacity</Label>
                  <Input name="luggageCapacity" type="number" defaultValue="2" data-testid="input-vehicle-type-luggage" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Vehicle Image</Label>
                <div className="border-2 border-dashed border-gray-200 rounded-xl p-4 text-center">
                  {imagePreview ? (
                    <div className="relative">
                      <img src={imagePreview} alt="Preview" className="w-full h-32 object-cover rounded-lg mb-2" />
                      <Button type="button" variant="outline" size="sm" className="rounded-xl" onClick={() => { setImagePreview(null); setImageUrl(''); }}>
                        Remove
                      </Button>
                    </div>
                  ) : (
                    <label className="cursor-pointer block">
                      <input type="file" accept="image/*" onChange={handleImageUpload} className="hidden" data-testid="input-vehicle-type-image" />
                      <div className="py-4">
                        {uploadingImage ? (
                          <Loader2 className="w-8 h-8 mx-auto animate-spin text-gray-400" />
                        ) : (
                          <>
                            <Upload className="w-8 h-8 mx-auto text-gray-400 mb-2" />
                            <p className="text-sm text-gray-500">Click to upload image</p>
                            <p className="text-xs text-gray-400">JPG, PNG, WebP up to 10MB</p>
                          </>
                        )}
                      </div>
                    </label>
                  )}
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#ff7e29]" disabled={addMutation.isPending || uploadingImage} data-testid="button-save-vehicle-type">
                {addMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Save Vehicle Type
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.vehicleTypes?.map((type: any) => (
          <Card key={type.id} className="border-none shadow-sm rounded-2xl overflow-hidden" data-testid={`card-vehicle-type-${type.id}`}>
            <div className="aspect-video bg-gray-100 flex items-center justify-center">
              {type.imageUrl ? (
                <img src={type.imageUrl} alt={type.name} className="w-full h-full object-cover" />
              ) : (
                <Car className="w-12 h-12 text-gray-300" />
              )}
            </div>
            <CardContent className="p-4 space-y-3">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="font-black text-gray-900">{type.name}</h3>
                  <p className="text-xs text-gray-500">{type.description || 'No description'}</p>
                </div>
                <Badge className={type.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                  {type.isActive ? 'Active' : 'Inactive'}
                </Badge>
              </div>
              <div className="grid grid-cols-3 gap-2 text-center">
                <div className="p-2 bg-gray-50 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase">Price/km</p>
                  <p className="font-bold text-sm">${((type.basePrice || 0) / 100).toFixed(2)}</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase">Capacity</p>
                  <p className="font-bold text-sm">{type.capacity || 4}</p>
                </div>
                <div className="p-2 bg-gray-50 rounded-lg">
                  <p className="text-[10px] text-gray-400 uppercase">Luggage</p>
                  <p className="font-bold text-sm">{type.luggageCapacity || 2}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="outline" className="flex-1 rounded-xl" onClick={() => setEditingType(type)} data-testid={`button-edit-type-${type.id}`}>
                  Edit
                </Button>
                <Button size="sm" variant="destructive" className="rounded-xl" onClick={() => deleteMutation.mutate(type.id)} disabled={deleteMutation.isPending} data-testid={`button-delete-type-${type.id}`}>
                  {deleteMutation.isPending ? <Loader2 className="w-3 h-3 animate-spin" /> : <X className="w-4 h-4" />}
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
        {(!data?.vehicleTypes || data.vehicleTypes.length === 0) && (
          <Card className="col-span-full p-8 text-center border-dashed border-2">
            <Car className="w-12 h-12 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500">No vehicle types yet. Add your first one!</p>
          </Card>
        )}
      </div>

      {editingType && (
        <Dialog open={!!editingType} onOpenChange={() => setEditingType(null)}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Edit Vehicle Type</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              updateMutation.mutate({
                id: editingType.id,
                name: formData.get('name'),
                description: formData.get('description'),
                basePrice: parseInt(formData.get('basePrice') as string || '0'),
                capacity: parseInt(formData.get('capacity') as string || '4'),
                luggageCapacity: parseInt(formData.get('luggageCapacity') as string || '2'),
                imageUrl: formData.get('imageUrl'),
                isActive: formData.get('isActive') === 'on',
              });
            }} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Name</Label>
                  <Input name="name" defaultValue={editingType.name} required />
                </div>
                <div className="space-y-2">
                  <Label>Capacity</Label>
                  <Input name="capacity" type="number" defaultValue={editingType.capacity || 4} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Description</Label>
                <Textarea name="description" defaultValue={editingType.description || ''} />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Base Price (cents/km)</Label>
                  <Input name="basePrice" type="number" defaultValue={editingType.basePrice || 0} />
                </div>
                <div className="space-y-2">
                  <Label>Luggage Capacity</Label>
                  <Input name="luggageCapacity" type="number" defaultValue={editingType.luggageCapacity || 2} />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input name="imageUrl" defaultValue={editingType.imageUrl || ''} />
              </div>
              <div className="flex items-center gap-2">
                <input type="checkbox" name="isActive" id="isActive" defaultChecked={editingType.isActive !== false} className="rounded" />
                <Label htmlFor="isActive">Active</Label>
              </div>
              <Button type="submit" className="w-full bg-[#ff7e29]" disabled={updateMutation.isPending}>
                {updateMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Update Vehicle Type
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      )}
    </div>
  );
}

function OverviewTab({ stats, revenueData, analytics, loading }: { stats: any[], revenueData: any[], analytics?: Analytics, loading: boolean }) {
  const totalRevenue = (analytics?.revenue.total || 0) / 100;
  
  return (
    <div className="space-y-8">
      {loading ? (
        <div className="flex items-center justify-center py-20">
          <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
            {stats.map((stat, i) => (
              <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                      <stat.icon className="w-6 h-6" />
                    </div>
                    <Badge variant="outline" className="text-gray-600 border-gray-200 bg-gray-50 font-bold">{stat.change}</Badge>
                  </div>
                  <p className="text-sm text-gray-400 font-bold uppercase tracking-wider">{stat.label}</p>
                  <h3 className="text-3xl font-black mt-1 text-gray-900">{stat.value}</h3>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            <Card className="lg:col-span-2 border-none shadow-sm rounded-[2rem] bg-white relative">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-black">Revenue Distribution</CardTitle>
                  <p className="text-xs text-gray-400 font-medium">Earnings across platform verticals</p>
                </div>
                <Button variant="ghost" size="icon"><Activity className="w-5 h-5 text-gray-400" /></Button>
              </CardHeader>
              <CardContent>
                <div className="h-[300px] flex items-center justify-center relative">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={revenueData}
                        innerRadius={80}
                        outerRadius={120}
                        paddingAngle={8}
                        dataKey="value"
                      >
                        {revenueData.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={entry.color} strokeWidth={0} />
                        ))}
                      </Pie>
                      <RechartsTooltip formatter={(value: number) => `$${(value / 100).toLocaleString()}`} />
                    </PieChart>
                  </ResponsiveContainer>
                  <div className="absolute flex flex-col items-center pointer-events-none">
                    <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total</p>
                    <p className="text-3xl font-black text-gray-900">${totalRevenue.toLocaleString()}</p>
                  </div>
                </div>
                <div className="flex justify-center gap-12 mt-4">
                  {revenueData.map((item, i) => (
                    <div key={i} className="flex items-center gap-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                      <span className="text-xs font-black text-gray-600 uppercase tracking-widest">{item.name}</span>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-none shadow-sm rounded-[2rem] bg-white">
              <CardHeader><CardTitle className="text-xl font-black">Booking Summary</CardTitle></CardHeader>
              <CardContent className="space-y-6">
                <div className="flex items-center justify-between p-4 bg-orange-50 rounded-2xl border border-orange-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-orange-200 rounded-xl flex items-center justify-center text-orange-700"><Car className="w-5 h-5" /></div>
                    <div><p className="font-bold text-orange-900 text-sm">Transfers</p><p className="text-[10px] text-orange-700">{analytics?.bookings.transfers || 0} bookings</p></div>
                  </div>
                  <Badge className="bg-orange-600">${((analytics?.revenue.transfers || 0) / 100).toFixed(0)}</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-200 rounded-xl flex items-center justify-center text-blue-700"><Map className="w-5 h-5" /></div>
                    <div><p className="font-bold text-blue-900 text-sm">Safaris</p><p className="text-[10px] text-blue-700">{analytics?.bookings.safaris || 0} bookings</p></div>
                  </div>
                  <Badge className="bg-blue-600">${((analytics?.revenue.safaris || 0) / 100).toFixed(0)}</Badge>
                </div>
                <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-green-200 rounded-xl flex items-center justify-center text-green-700"><Globe className="w-5 h-5" /></div>
                    <div><p className="font-bold text-green-900 text-sm">Experiences</p><p className="text-[10px] text-green-700">{analytics?.bookings.experiences || 0} bookings</p></div>
                  </div>
                  <Badge className="bg-green-600">${((analytics?.revenue.experiences || 0) / 100).toFixed(0)}</Badge>
                </div>
                <div className="pt-4 border-t border-gray-100">
                  <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Pending Actions</p>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-600">Pending Transfers</span>
                      <span className="font-black text-[#ff7e29]">{analytics?.pendingTransfers || 0} Pending</span>
                    </div>
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-medium text-gray-600">Contact Messages</span>
                      <span className="font-black text-blue-500">{analytics?.contactMessages || 0} Unread</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {analytics?.recentTransfers && analytics.recentTransfers.length > 0 && (
            <Card className="border-none shadow-sm rounded-[2rem] bg-white mt-8">
              <CardHeader className="flex flex-row items-center justify-between">
                <div>
                  <CardTitle className="text-xl font-black">Recent Transfer Bookings</CardTitle>
                  <p className="text-xs text-gray-400 font-medium">Latest incoming bookings</p>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {analytics.recentTransfers.map((booking, i) => (
                    <div key={i} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                          booking.status === 'pending' ? 'bg-yellow-100 text-yellow-600' :
                          booking.status === 'assigned' ? 'bg-blue-100 text-blue-600' :
                          booking.status === 'completed' ? 'bg-green-100 text-green-600' :
                          'bg-gray-100 text-gray-600'
                        }`}>
                          <Car className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="font-bold text-sm">{booking.pickup} → {booking.dropoff}</p>
                          <p className="text-xs text-gray-500">{booking.date} at {booking.time} • {booking.passengers} passengers</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className="text-sm font-bold text-[#ff7e29]">
                          ${((booking.estimatedPrice || 0) / 100).toFixed(0)}
                        </span>
                        <Badge variant={booking.status === 'pending' ? 'destructive' : 'default'}>
                          {booking.status}
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          )}
        </>
      )}
    </div>
  )
}

function IncomingTransfersTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [selectedTransfer, setSelectedTransfer] = useState<TransferBooking | null>(null)
  const [selectedDriver, setSelectedDriver] = useState<string>("")

  const { data: transfers, isLoading: transfersLoading } = useQuery<TransferBooking[]>({
    queryKey: ['admin-transfers'],
    queryFn: async () => {
      const res = await fetch('/api/admin/transfers');
      if (!res.ok) throw new Error('Failed to fetch transfers');
      return res.json();
    }
  });

  const { data: driversData } = useQuery<{ drivers: Driver[]; stats: any }>({
    queryKey: ['admin-drivers'],
    queryFn: async () => {
      const res = await fetch('/api/admin/drivers');
      if (!res.ok) throw new Error('Failed to fetch drivers');
      return res.json();
    }
  });
  const drivers = driversData?.drivers || [];

  const assignMutation = useMutation({
    mutationFn: async ({ transferId, driver }: { transferId: string, driver: Driver }) => {
      const res = await fetch(`/api/admin/transfers/${transferId}/assign`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          driverId: driver.id,
          driverName: driver.name,
          driverPhone: driver.phone
        })
      });
      if (!res.ok) throw new Error('Failed to assign driver');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-transfers'] });
      queryClient.invalidateQueries({ queryKey: ['admin-analytics'] });
      toast({ title: "Driver Assigned", description: "The transfer has been assigned successfully." });
      setSelectedTransfer(null);
      setSelectedDriver("");
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to assign driver.", variant: "destructive" });
    }
  });

  const statusMutation = useMutation({
    mutationFn: async ({ transferId, status }: { transferId: string, status: string }) => {
      const res = await fetch(`/api/admin/transfers/${transferId}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error('Failed to update status');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-transfers'] });
      queryClient.invalidateQueries({ queryKey: ['admin-analytics'] });
      toast({ title: "Status Updated", description: "The transfer status has been updated." });
    }
  });

  const handleAssignDriver = () => {
    if (!selectedTransfer || !selectedDriver) return;
    const driver = drivers?.find(d => d.id === selectedDriver);
    if (driver) {
      assignMutation.mutate({ transferId: selectedTransfer.id, driver });
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200';
      case 'assigned': return 'bg-blue-100 text-blue-800 border-blue-200';
      case 'in_transit': return 'bg-purple-100 text-purple-800 border-purple-200';
      case 'completed': return 'bg-green-100 text-green-800 border-green-200';
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200';
      default: return 'bg-gray-100 text-gray-800 border-gray-200';
    }
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle className="text-xl font-black">Incoming Transfer Bookings</CardTitle>
          <p className="text-xs text-gray-400 font-medium">Manage and assign drivers to transfers</p>
        </div>
        <Badge variant="outline" className="font-bold">
          {transfers?.filter(t => t.status === 'pending').length || 0} Pending
        </Badge>
      </CardHeader>
      <CardContent>
        {transfersLoading ? (
          <div className="flex items-center justify-center py-20">
            <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
          </div>
        ) : transfers && transfers.length > 0 ? (
          <div className="space-y-4">
            {transfers.map(transfer => (
              <div key={transfer.id} className="p-5 border rounded-2xl hover:shadow-md transition-shadow">
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-2">
                      <Badge variant="outline" className="text-[10px] font-mono">{transfer.id.slice(0, 8)}</Badge>
                      <Badge className={getStatusColor(transfer.status)}>{transfer.status}</Badge>
                      {transfer.paymentStatus && (
                        <Badge variant="outline" className="text-[10px]">
                          Payment: {transfer.paymentStatus}
                        </Badge>
                      )}
                    </div>
                    <p className="font-bold text-sm flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-green-500" /> {transfer.pickup}
                      <ChevronRight className="w-4 h-4 text-gray-400" />
                      <MapPin className="w-4 h-4 text-red-500" /> {transfer.dropoff}
                    </p>
                    <div className="flex flex-wrap gap-4 mt-2 text-xs text-gray-500">
                      <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {transfer.date} at {transfer.time}</span>
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {transfer.passengers} passengers</span>
                      <span className="flex items-center gap-1"><Car className="w-3 h-3" /> {transfer.vehicleType}</span>
                    </div>
                    {transfer.driverName && (
                      <div className="mt-2 flex items-center gap-2 text-xs text-blue-600">
                        <User className="w-3 h-3" />
                        <span className="font-medium">Driver: {transfer.driverName}</span>
                        {transfer.driverPhone && (
                          <>
                            <Phone className="w-3 h-3 ml-2" />
                            <span>{transfer.driverPhone}</span>
                          </>
                        )}
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <span className="text-xl font-black text-[#ff7e29]">
                      ${((transfer.estimatedPrice || 0) / 100).toFixed(0)}
                    </span>
                    <div className="flex gap-2">
                      {transfer.status === 'pending' && (
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button size="sm" className="rounded-xl bg-[#ff7e29]" onClick={() => setSelectedTransfer(transfer)}>
                              Assign Driver
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Assign Driver</DialogTitle>
                              <DialogDescription>
                                Select a driver to assign to this transfer
                              </DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="p-4 bg-gray-50 rounded-xl">
                                <p className="font-bold text-sm">{transfer.pickup} → {transfer.dropoff}</p>
                                <p className="text-xs text-gray-500">{transfer.date} at {transfer.time}</p>
                              </div>
                              <Select value={selectedDriver} onValueChange={setSelectedDriver}>
                                <SelectTrigger>
                                  <SelectValue placeholder="Select a driver" />
                                </SelectTrigger>
                                <SelectContent>
                                  {drivers?.map(driver => (
                                    <SelectItem key={driver.id} value={driver.id}>
                                      {driver.name} - {driver.vehiclePlate} ({driver.city})
                                    </SelectItem>
                                  ))}
                                </SelectContent>
                              </Select>
                              <Button 
                                className="w-full bg-[#ff7e29]" 
                                onClick={handleAssignDriver}
                                disabled={!selectedDriver || assignMutation.isPending}
                              >
                                {assignMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                                Assign Driver
                              </Button>
                            </div>
                          </DialogContent>
                        </Dialog>
                      )}
                      {transfer.status === 'assigned' && (
                        <Button 
                          size="sm" 
                          variant="outline" 
                          className="rounded-xl"
                          onClick={() => statusMutation.mutate({ transferId: transfer.id, status: 'in_transit' })}
                        >
                          Mark In Transit
                        </Button>
                      )}
                      {transfer.status === 'in_transit' && (
                        <Button 
                          size="sm" 
                          className="rounded-xl bg-green-600"
                          onClick={() => statusMutation.mutate({ transferId: transfer.id, status: 'completed' })}
                        >
                          Complete
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <Car className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-gray-500 font-medium">No transfer bookings yet</p>
            <p className="text-xs text-gray-400 mt-1">New bookings will appear here</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}

function AnalyticsTab({ analytics, loading }: { analytics?: Analytics, loading: boolean }) {
  const { toast } = useToast();
  const [dateRange, setDateRange] = useState<'7d' | '30d' | '90d' | 'custom'>('30d');
  const [startDate, setStartDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() - 30);
    return d.toISOString().split('T')[0];
  });
  const [endDate, setEndDate] = useState(() => new Date().toISOString().split('T')[0]);
  const [exportLoading, setExportLoading] = useState(false);

  const getDateParams = () => {
    const now = new Date();
    let start = new Date();
    switch (dateRange) {
      case '7d':
        start.setDate(now.getDate() - 7);
        break;
      case '30d':
        start.setDate(now.getDate() - 30);
        break;
      case '90d':
        start.setDate(now.getDate() - 90);
        break;
      case 'custom':
        return { startDate, endDate };
    }
    return { startDate: start.toISOString().split('T')[0], endDate: now.toISOString().split('T')[0] };
  };

  const { data: financialReport, isLoading: reportLoading, refetch: refetchReport } = useQuery({
    queryKey: ['financial-report', dateRange, startDate, endDate],
    queryFn: async () => {
      const params = getDateParams();
      const res = await fetch(`/api/admin/reports/financial?startDate=${params.startDate}&endDate=${params.endDate}`);
      if (!res.ok) throw new Error('Failed to fetch financial report');
      return res.json();
    }
  });

  const handleExportCSV = async (reportType: 'financial' | 'payouts') => {
    setExportLoading(true);
    try {
      const params = getDateParams();
      const url = reportType === 'financial' 
        ? `/api/admin/reports/financial?startDate=${params.startDate}&endDate=${params.endDate}&format=csv`
        : `/api/admin/reports/payouts?startDate=${params.startDate}&endDate=${params.endDate}&format=csv`;
      
      const res = await fetch(url);
      if (!res.ok) throw new Error('Export failed');
      
      const blob = await res.blob();
      const downloadUrl = window.URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = downloadUrl;
      a.download = `${reportType}-report-${params.startDate}-to-${params.endDate}.csv`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      window.URL.revokeObjectURL(downloadUrl);
      
      toast({ title: "Export Complete", description: `${reportType === 'financial' ? 'Financial' : 'Payouts'} report downloaded successfully.` });
    } catch (error) {
      toast({ title: "Export Failed", description: "Could not generate report. Please try again.", variant: "destructive" });
    } finally {
      setExportLoading(false);
    }
  };

  const handleExportPDF = async (reportType: 'financial' | 'bookings' | 'payouts') => {
    setExportLoading(true);
    try {
      const params = getDateParams();
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      
      doc.setFillColor(255, 126, 41);
      doc.rect(0, 0, pageWidth, 40, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(22);
      doc.setFont('helvetica', 'bold');
      doc.text('JAMBO XPRESS', 14, 20);
      doc.setFontSize(12);
      doc.setFont('helvetica', 'normal');
      doc.text(`${reportType.charAt(0).toUpperCase() + reportType.slice(1)} Report`, 14, 30);
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.text(`Period: ${params.startDate} to ${params.endDate}`, 14, 50);
      doc.text(`Generated: ${new Date().toLocaleString()}`, 14, 56);
      
      if (reportType === 'financial' && financialReport) {
        const totals = financialReport.totals || {};
        const breakdown = financialReport.breakdown?.byType || {};
        
        autoTable(doc, {
          startY: 65,
          head: [['Metric', 'Value']],
          body: [
            ['Gross Revenue', `KES ${(totals.grossRevenue || 0).toLocaleString()}`],
            ['Paid Revenue', `KES ${(totals.paidRevenue || 0).toLocaleString()}`],
            ['Pending Revenue', `KES ${(totals.pendingRevenue || 0).toLocaleString()}`],
            ['Completed Bookings', totals.completedBookings || 0],
            ['Pending Bookings', totals.pendingBookings || 0],
            ['Cancelled Bookings', totals.cancelledBookings || 0],
          ],
          theme: 'striped',
          headStyles: { fillColor: [255, 126, 41] }
        });
        
        autoTable(doc, {
          startY: (doc as any).lastAutoTable.finalY + 15,
          head: [['Service Type', 'Bookings', 'Revenue (KES)']],
          body: [
            ['Transfers', breakdown.transfers?.count || 0, (breakdown.transfers?.revenue || 0).toLocaleString()],
            ['Safaris', breakdown.safaris?.count || 0, (breakdown.safaris?.revenue || 0).toLocaleString()],
            ['Experiences', breakdown.experiences?.count || 0, (breakdown.experiences?.revenue || 0).toLocaleString()],
          ],
          theme: 'striped',
          headStyles: { fillColor: [255, 126, 41] }
        });
      } else if (reportType === 'bookings' && analytics) {
        autoTable(doc, {
          startY: 65,
          head: [['Service', 'Total Bookings', 'Revenue (KES)']],
          body: [
            ['Transfers', analytics.bookings.transfers || 0, ((analytics.revenue.transfers || 0) / 100).toLocaleString()],
            ['Safaris', analytics.bookings.safaris || 0, ((analytics.revenue.safaris || 0) / 100).toLocaleString()],
            ['Experiences', analytics.bookings.experiences || 0, ((analytics.revenue.experiences || 0) / 100).toLocaleString()],
            ['Total', analytics.bookings.total || 0, ((analytics.revenue.total || 0) / 100).toLocaleString()],
          ],
          theme: 'striped',
          headStyles: { fillColor: [255, 126, 41] }
        });
      } else if (reportType === 'payouts') {
        const res = await fetch(`/api/admin/reports/payouts?startDate=${params.startDate}&endDate=${params.endDate}`);
        if (res.ok) {
          const payoutsData = await res.json();
          autoTable(doc, {
            startY: 65,
            head: [['Driver/Host', 'Service Type', 'Amount (KES)', 'Status', 'Date']],
            body: (payoutsData.payouts || []).map((p: any) => [
              p.name || 'N/A',
              p.type || 'N/A',
              (p.amount || 0).toLocaleString(),
              p.status || 'N/A',
              p.date ? new Date(p.date).toLocaleDateString() : 'N/A'
            ]),
            theme: 'striped',
            headStyles: { fillColor: [255, 126, 41] }
          });
        }
      }
      
      const pageCount = doc.getNumberOfPages();
      for (let i = 1; i <= pageCount; i++) {
        doc.setPage(i);
        doc.setFontSize(8);
        doc.setTextColor(128, 128, 128);
        doc.text(`Page ${i} of ${pageCount} | Jambo Xpress - Confidential`, pageWidth / 2, doc.internal.pageSize.getHeight() - 10, { align: 'center' });
      }
      
      doc.save(`jambo-xpress-${reportType}-report-${params.startDate}-to-${params.endDate}.pdf`);
      toast({ title: "PDF Export Complete", description: `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report downloaded as PDF.` });
    } catch (error) {
      console.error('PDF export error:', error);
      toast({ title: "Export Failed", description: "Could not generate PDF. Please try again.", variant: "destructive" });
    } finally {
      setExportLoading(false);
    }
  };

  const handleExportReceiptPDF = (booking: any, type: 'transfer' | 'experience' | 'safari') => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      
      doc.setFillColor(255, 126, 41);
      doc.rect(0, 0, pageWidth, 50, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('JAMBO XPRESS', 14, 25);
      doc.setFontSize(14);
      doc.text('BOOKING RECEIPT', 14, 38);
      
      doc.setTextColor(0, 0, 0);
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      
      let yPos = 65;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Receipt Details', 14, yPos);
      yPos += 10;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      
      const details = [
        ['Booking ID:', booking.id || 'N/A'],
        ['Service Type:', type.charAt(0).toUpperCase() + type.slice(1)],
        ['Date:', booking.date || 'N/A'],
        ['Time:', booking.time || 'N/A'],
        ['Status:', booking.status || 'N/A'],
        ['Payment Method:', booking.paymentMethod || 'N/A'],
        ['Payment Status:', booking.paymentStatus || 'N/A'],
      ];
      
      if (type === 'transfer') {
        details.push(
          ['Pickup:', booking.pickup || 'N/A'],
          ['Dropoff:', booking.dropoff || 'N/A'],
          ['Passengers:', String(booking.passengers || 1)],
          ['Vehicle Type:', booking.vehicleType || 'N/A'],
          ['Distance:', `${booking.distance || 0} km`],
          ['Amount:', `KES ${(booking.estimatedPrice || 0).toLocaleString()}`]
        );
      } else if (type === 'experience') {
        details.push(
          ['Experience:', booking.experienceName || 'N/A'],
          ['Guests:', String(booking.guests || 1)],
          ['Pickup:', booking.pickupLocation || 'N/A'],
          ['Dropoff:', booking.dropoffLocation || 'N/A'],
          ['Amount:', `KES ${(booking.totalPrice || 0).toLocaleString()}`]
        );
      }
      
      if (booking.driverName) {
        details.push(['Driver:', booking.driverName]);
      }
      
      details.forEach(([label, value]) => {
        doc.setFont('helvetica', 'bold');
        doc.text(label, 14, yPos);
        doc.setFont('helvetica', 'normal');
        doc.text(String(value), 70, yPos);
        yPos += 8;
      });
      
      yPos += 15;
      doc.setDrawColor(255, 126, 41);
      doc.setLineWidth(0.5);
      doc.line(14, yPos, pageWidth - 14, yPos);
      yPos += 10;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      const totalAmount = type === 'transfer' ? booking.estimatedPrice : booking.totalPrice;
      doc.text(`Total: KES ${(totalAmount || 0).toLocaleString()}`, 14, yPos);
      
      doc.setFontSize(8);
      doc.setTextColor(128, 128, 128);
      doc.text('Thank you for choosing Jambo Xpress!', pageWidth / 2, doc.internal.pageSize.getHeight() - 20, { align: 'center' });
      doc.text(`Generated: ${new Date().toLocaleString()}`, pageWidth / 2, doc.internal.pageSize.getHeight() - 12, { align: 'center' });
      
      doc.save(`jambo-xpress-receipt-${booking.id || 'booking'}.pdf`);
      toast({ title: "Receipt Downloaded", description: "Booking receipt saved as PDF." });
    } catch (error) {
      console.error('Receipt PDF error:', error);
      toast({ title: "Export Failed", description: "Could not generate receipt.", variant: "destructive" });
    }
  };

  const bookingData = [
    { name: 'Transfers', value: analytics?.bookings.transfers || 0 },
    { name: 'Safaris', value: analytics?.bookings.safaris || 0 },
    { name: 'Experiences', value: analytics?.bookings.experiences || 0 },
  ];

  const revenueData = [
    { name: 'Transfers', value: (analytics?.revenue.transfers || 0) / 100 },
    { name: 'Safaris', value: (analytics?.revenue.safaris || 0) / 100 },
    { name: 'Experiences', value: (analytics?.revenue.experiences || 0) / 100 },
  ];

  const reportBreakdown = financialReport?.breakdown?.byType || { transfers: { count: 0, revenue: 0 }, safaris: { count: 0, revenue: 0 }, experiences: { count: 0, revenue: 0 } };
  const reportTotals = financialReport?.totals || { grossRevenue: 0, paidRevenue: 0, pendingRevenue: 0, completedBookings: 0, pendingBookings: 0, cancelledBookings: 0 };

  if (loading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-8">
      <Card className="border-none shadow-sm rounded-[2rem] bg-white p-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h3 className="text-xl font-black">Financial Reports</h3>
            <p className="text-sm text-gray-500">Generate and export detailed financial reports</p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Select value={dateRange} onValueChange={(v: any) => setDateRange(v)}>
              <SelectTrigger className="w-[140px] rounded-xl">
                <SelectValue placeholder="Date range" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
                <SelectItem value="90d">Last 90 days</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
            {dateRange === 'custom' && (
              <>
                <Input
                  type="date"
                  value={startDate}
                  onChange={(e) => setStartDate(e.target.value)}
                  className="w-[150px] rounded-xl"
                />
                <span className="text-gray-400">to</span>
                <Input
                  type="date"
                  value={endDate}
                  onChange={(e) => setEndDate(e.target.value)}
                  className="w-[150px] rounded-xl"
                />
              </>
            )}
            <Button onClick={() => refetchReport()} variant="outline" className="rounded-xl" disabled={reportLoading}>
              <RefreshCw className={`w-4 h-4 mr-2 ${reportLoading ? 'animate-spin' : ''}`} />
              Refresh
            </Button>
            <Button 
              onClick={() => handleExportPDF('financial')} 
              className="rounded-xl bg-[#ff7e29] hover:bg-[#e06a1f]" 
              disabled={exportLoading}
              data-testid="button-export-financial-pdf"
            >
              {exportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
              Export PDF
            </Button>
          </div>
        </div>
      </Card>

      <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
        <Card className="p-5 border-none shadow-sm bg-[#ff7e29]/10 rounded-2xl">
          <p className="text-[10px] text-[#ff7e29] font-black uppercase tracking-widest">Gross Revenue</p>
          <p className="text-2xl font-black text-[#ff7e29]">KES {(reportTotals.grossRevenue || 0).toLocaleString()}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] text-green-600 font-black uppercase tracking-widest">Paid Revenue</p>
          <p className="text-2xl font-black text-green-600">KES {(reportTotals.paidRevenue || 0).toLocaleString()}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] text-yellow-600 font-black uppercase tracking-widest">Pending</p>
          <p className="text-2xl font-black text-yellow-600">KES {(reportTotals.pendingRevenue || 0).toLocaleString()}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Completed</p>
          <p className="text-2xl font-black text-blue-600">{reportTotals.completedBookings}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-purple-50 rounded-2xl">
          <p className="text-[10px] text-purple-600 font-black uppercase tracking-widest">Pending</p>
          <p className="text-2xl font-black text-purple-600">{reportTotals.pendingBookings}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] text-red-600 font-black uppercase tracking-widest">Cancelled</p>
          <p className="text-2xl font-black text-red-600">{reportTotals.cancelledBookings}</p>
        </Card>
      </div>

      <div className="grid lg:grid-cols-2 gap-8">
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap">
            <CardTitle className="text-xl font-black">Bookings by Category</CardTitle>
            <div className="flex gap-2">
              <Button 
                onClick={() => handleExportCSV('financial')} 
                variant="outline" 
                size="sm"
                className="rounded-xl"
                disabled={exportLoading}
                data-testid="button-export-bookings-csv"
              >
                {exportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                CSV
              </Button>
              <Button 
                onClick={() => handleExportPDF('bookings')} 
                variant="default" 
                size="sm"
                className="rounded-xl bg-[#ff7e29] hover:bg-[#e06a1f]"
                disabled={exportLoading}
                data-testid="button-export-bookings-pdf"
              >
                {exportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={bookingData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip />
                  <Bar dataKey="value" fill="#ff7e29" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader className="flex flex-row items-center justify-between gap-2 flex-wrap">
            <CardTitle className="text-xl font-black">Revenue by Category</CardTitle>
            <div className="flex gap-2">
              <Button 
                onClick={() => handleExportCSV('payouts')} 
                variant="outline" 
                size="sm"
                className="rounded-xl"
                disabled={exportLoading}
                data-testid="button-export-payouts-csv"
              >
                {exportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                CSV
              </Button>
              <Button 
                onClick={() => handleExportPDF('payouts')} 
                variant="default" 
                size="sm"
                className="rounded-xl bg-[#ff7e29] hover:bg-[#e06a1f]"
                disabled={exportLoading}
                data-testid="button-export-payouts-pdf"
              >
                {exportLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4 mr-2" />}
                PDF
              </Button>
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={revenueData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" />
                  <YAxis />
                  <RechartsTooltip formatter={(value) => `KES ${value}`} />
                  <Bar dataKey="value" fill="#10b981" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black">Revenue Breakdown by Service</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 bg-[#ff7e29]/5 rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-gray-600">Transfers</span>
                <Car className="w-5 h-5 text-[#ff7e29]" />
              </div>
              <p className="text-2xl font-black text-[#ff7e29]">KES {(reportBreakdown.transfers?.revenue || 0).toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{reportBreakdown.transfers?.count || 0} bookings</p>
            </div>
            <div className="p-6 bg-blue-50 rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-gray-600">Safaris</span>
                <Map className="w-5 h-5 text-blue-500" />
              </div>
              <p className="text-2xl font-black text-blue-600">KES {(reportBreakdown.safaris?.revenue || 0).toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{reportBreakdown.safaris?.count || 0} bookings</p>
            </div>
            <div className="p-6 bg-green-50 rounded-2xl">
              <div className="flex items-center justify-between mb-3">
                <span className="text-sm font-bold text-gray-600">Experiences</span>
                <Globe className="w-5 h-5 text-green-500" />
              </div>
              <p className="text-2xl font-black text-green-600">KES {(reportBreakdown.experiences?.revenue || 0).toLocaleString()}</p>
              <p className="text-xs text-gray-500 mt-1">{reportBreakdown.experiences?.count || 0} bookings</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function UserManagementTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [searchQuery, setSearchQuery] = useState("")

  const { data, isLoading } = useQuery<{ users: any[], stats: any }>({
    queryKey: ['admin-users']
  });

  const filteredUsers = data?.users?.filter(u => {
    const name = `${u.firstName || ''} ${u.lastName || ''}`.toLowerCase();
    const query = searchQuery.toLowerCase();
    return name.includes(query) || (u.email || '').toLowerCase().includes(query) || (u.phone || '').includes(query);
  }) || [];

  const handleManageProfile = (user: any) => {
    toast({ title: "Profile Manager", description: `Opening profile for ${user.firstName || 'User'}...` })
  }

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <CardTitle className="text-xl font-black">User Directory</CardTitle>
          <p className="text-xs text-gray-400 mt-1">
            {data?.stats?.total || 0} total users • {data?.stats?.admins || 0} admins • {data?.stats?.hosts || 0} hosts • {data?.stats?.drivers || 0} drivers
          </p>
        </div>
        <div className="flex gap-2">
          <Input 
            placeholder="Search by name, email, or phone..." 
            className="h-9 w-64 rounded-xl" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            data-testid="input-user-search"
          />
          <Button size="sm" variant="outline" className="rounded-xl"><Filter className="w-4 h-4 mr-2" /> Filters</Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-gray-500 border-b">
                <th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">User</th>
                <th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Phone</th>
                <th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Role</th>
                <th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Joined</th>
                <th className="pb-4 text-right font-black uppercase tracking-widest text-[10px]">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y">
              {filteredUsers.map((u: any) => (
                <tr key={u.id} className="group hover:bg-gray-50/50" data-testid={`row-user-${u.id}`}>
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      {u.profileImageUrl ? (
                        <img src={u.profileImageUrl} alt="" className="w-8 h-8 rounded-full object-cover" />
                      ) : (
                        <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-500">
                          {(u.firstName || u.email || 'U')[0].toUpperCase()}
                        </div>
                      )}
                      <div>
                        <p className="font-bold">{u.firstName || ''} {u.lastName || ''}</p>
                        <p className="text-xs text-gray-400">{u.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-4">
                    <div className="flex items-center gap-1 text-gray-600">
                      <Phone className="w-3 h-3" />
                      <span className="text-xs">{u.phone || 'Not provided'}</span>
                    </div>
                  </td>
                  <td className="py-4">
                    <Badge variant="outline" className={
                      u.role === 'admin' ? 'border-purple-200 text-purple-700' :
                      u.role === 'host' ? 'border-blue-200 text-blue-700' :
                      u.role === 'driver' ? 'border-orange-200 text-orange-700' :
                      'border-gray-200 text-gray-600'
                    }>
                      {(u.role || 'client').charAt(0).toUpperCase() + (u.role || 'client').slice(1)}
                    </Badge>
                  </td>
                  <td className="py-4 text-xs text-gray-500">
                    {u.createdAt ? new Date(u.createdAt).toLocaleDateString() : 'N/A'}
                  </td>
                  <td className="py-4 text-right">
                    <Button variant="ghost" size="sm" onClick={() => handleManageProfile(u)} data-testid={`button-manage-${u.id}`}>
                      Manage
                    </Button>
                  </td>
                </tr>
              ))}
              {filteredUsers.length === 0 && (
                <tr>
                  <td colSpan={5} className="py-12 text-center text-gray-500">
                    <Users className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                    <p className="font-bold">No users found</p>
                    <p className="text-sm">Try a different search term</p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function SafariCMSTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [showCreateDialog, setShowCreateDialog] = useState(false)
  const [newPackage, setNewPackage] = useState({
    title: '', slug: '', country: 'Kenya', durationDays: 3, nights: 2,
    experienceLevel: 'Mid-Range', priceUsd: 500, description: '', shortDescription: ''
  })

  const { data, isLoading } = useQuery<{ packages: any[]; stats: any }>({
    queryKey: ['admin-safari-packages'],
    queryFn: async () => {
      const res = await fetch('/api/admin/safari-packages');
      if (!res.ok) throw new Error('Failed to fetch packages');
      return res.json();
    }
  });

  const { data: analyticsData } = useQuery<any>({
    queryKey: ['admin-safari-analytics'],
    queryFn: async () => {
      const res = await fetch('/api/admin/safari-analytics');
      if (!res.ok) throw new Error('Failed to fetch analytics');
      return res.json();
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/safari-packages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to create package');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-safari-packages'] });
      toast({ title: "Package Created", description: "Safari package has been created." });
      setShowCreateDialog(false);
    }
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/safari-packages/${id}/approve`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to approve');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-safari-packages'] });
      toast({ title: "Package Approved", description: "Safari package is now published." });
    }
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/safari-packages/${id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ reason: 'Does not meet quality standards' })
      });
      if (!res.ok) throw new Error('Failed to reject');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-safari-packages'] });
      toast({ title: "Package Rejected", description: "Safari package has been rejected." });
    }
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/safari-packages/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-safari-packages'] });
      toast({ title: "Package Deleted", description: "Safari package has been removed." });
    }
  });

  const handleCreatePackage = () => {
    createMutation.mutate({
      ...newPackage,
      slug: newPackage.title.toLowerCase().replace(/\s+/g, '-')
    });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Packages</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats?.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Published</p>
          <p className="text-3xl font-black text-green-700">{data?.stats?.published || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Draft</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats?.draft || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Total Revenue</p>
          <p className="text-3xl font-black text-blue-700">KES {(analyticsData?.totalRevenue || 0).toLocaleString()}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black">Safari Packages</CardTitle>
            <p className="text-xs text-gray-400">Manage tour packages, approvals, and content</p>
          </div>
          <Dialog open={showCreateDialog} onOpenChange={setShowCreateDialog}>
            <DialogTrigger asChild>
              <Button size="sm" className="bg-[#ff7e29] rounded-xl font-bold">
                <Plus className="w-4 h-4 mr-2" /> New Package
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-lg">
              <DialogHeader>
                <DialogTitle>Create Safari Package</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Package Title</Label>
                  <Input 
                    value={newPackage.title}
                    onChange={(e) => setNewPackage(p => ({ ...p, title: e.target.value }))}
                    placeholder="e.g., Masai Mara Adventure"
                    className="rounded-xl"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Duration (Days)</Label>
                    <Input 
                      type="number"
                      value={newPackage.durationDays}
                      onChange={(e) => setNewPackage(p => ({ ...p, durationDays: parseInt(e.target.value) }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Nights</Label>
                    <Input 
                      type="number"
                      value={newPackage.nights}
                      onChange={(e) => setNewPackage(p => ({ ...p, nights: parseInt(e.target.value) }))}
                      className="rounded-xl"
                    />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price (USD)</Label>
                    <Input 
                      type="number"
                      value={newPackage.priceUsd}
                      onChange={(e) => setNewPackage(p => ({ ...p, priceUsd: parseInt(e.target.value) }))}
                      className="rounded-xl"
                    />
                  </div>
                  <div className="space-y-2">
                    <Label>Experience Level</Label>
                    <select 
                      className="w-full h-10 px-3 rounded-xl border bg-white"
                      value={newPackage.experienceLevel}
                      onChange={(e) => setNewPackage(p => ({ ...p, experienceLevel: e.target.value }))}
                    >
                      <option value="Budget">Budget</option>
                      <option value="Mid-Range">Mid-Range</option>
                      <option value="Luxury">Luxury</option>
                    </select>
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Short Description</Label>
                  <Input 
                    value={newPackage.shortDescription}
                    onChange={(e) => setNewPackage(p => ({ ...p, shortDescription: e.target.value }))}
                    placeholder="Brief summary..."
                    className="rounded-xl"
                  />
                </div>
                <Button onClick={handleCreatePackage} className="w-full bg-[#ff7e29] rounded-xl font-bold">
                  Create Package
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </CardHeader>
        <CardContent>
          {(!data?.packages || data.packages.length === 0) ? (
            <div className="py-12 text-center text-gray-500">
              <Map className="w-12 h-12 mx-auto mb-4 text-gray-300" />
              <p className="font-bold">No Safari Packages</p>
              <p className="text-sm">Create your first safari package to get started</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {data.packages.map((pkg: any) => (
                <div key={pkg.id} className="p-5 bg-gray-50 rounded-3xl border border-gray-100">
                  <div className="flex justify-between items-start mb-3">
                    <p className="font-bold text-sm">{pkg.title}</p>
                    <Badge className={
                      pkg.status === 'published' ? 'bg-green-100 text-green-700' : 
                      pkg.status === 'draft' ? 'bg-yellow-100 text-yellow-700' : 
                      'bg-red-100 text-red-700'
                    }>
                      {pkg.status}
                    </Badge>
                  </div>
                  <p className="text-xs text-gray-400 mb-2">{pkg.durationDays} Days / {pkg.nights} Nights</p>
                  <p className="text-sm font-black text-[#ff7e29] mb-4">${pkg.priceUsd}</p>
                  <div className="flex flex-wrap gap-2">
                    {pkg.status === 'draft' && (
                      <>
                        <Button size="sm" className="rounded-xl bg-green-600 hover:bg-green-700 font-bold" 
                          onClick={() => approveMutation.mutate(pkg.id)}>
                          Approve
                        </Button>
                        <Button size="sm" variant="outline" className="rounded-xl font-bold text-red-500"
                          onClick={() => rejectMutation.mutate(pkg.id)}>
                          Reject
                        </Button>
                      </>
                    )}
                    <Button size="sm" variant="ghost" className="rounded-xl font-bold text-gray-500"
                      onClick={() => deleteMutation.mutate(pkg.id)}>
                      Delete
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-blue-600" /> Safari Bookings
          </CardTitle>
        </CardHeader>
        <CardContent>
          {(!analyticsData?.recentBookings || analyticsData.recentBookings.length === 0) ? (
            <p className="text-gray-500 text-center py-8">No recent safari bookings</p>
          ) : (
            <div className="space-y-3">
              {analyticsData.recentBookings.map((booking: any) => (
                <div key={booking.id} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div>
                    <p className="font-bold">{booking.safariName}</p>
                    <p className="text-xs text-gray-500">{booking.guests} guests • {booking.startDate}</p>
                  </div>
                  <div className="flex items-center gap-3">
                    <p className="font-black text-[#ff7e29]">KES {(booking.totalPrice || 0).toLocaleString()}</p>
                    <Badge className={
                      booking.status === 'confirmed' ? 'bg-green-100 text-green-700' :
                      booking.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }>
                      {booking.status}
                    </Badge>
                  </div>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function VerificationsTab() {
  const { toast } = useToast()
  const [, setLocation] = useLocation()
  const apps = [
    { id: 1, name: "David Omondi", type: "Driver", docs: "4/4 (Verified)", date: "Dec 14" },
    { id: 2, name: "Sarah Guide", type: "Host", docs: "2/4 (Pending)", date: "Dec 15" },
  ]

  const handleVerify = (name: string) => {
    toast({ title: "Verification Started", description: `Opening verification panel for ${name}...` })
  }

  const handleViewAll = () => {
    setLocation("/admin/driver-verification")
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-black">Identity Verification Queue</CardTitle>
        <Button size="sm" variant="outline" className="rounded-xl font-bold" onClick={handleViewAll}>View All</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {apps.map(a => (
          <div key={a.id} className="p-4 bg-blue-50/50 border border-blue-100 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-xl flex items-center justify-center text-blue-600"><UserCheck className="w-5 h-5" /></div>
              <div>
                <p className="font-bold text-sm">{a.name}</p>
                <p className="text-xs text-gray-500">{a.type} Application • {a.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-black text-blue-700">{a.docs}</span>
              <Button size="sm" className="rounded-xl font-bold" onClick={() => handleVerify(a.name)}>Verify Identity</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function ModerationTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<{ logs: any[], stats: any }>({
    queryKey: ['admin-moderation-logs']
  });

  const banUserMutation = useMutation({
    mutationFn: async (logId: string) => {
      const res = await fetch(`/api/admin/moderation-logs/${logId}/ban-user`, { method: 'POST' });
      if (!res.ok) throw new Error('Failed to ban user');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-moderation-logs'] });
      toast({ title: "User Banned", description: "User has been banned from the platform.", variant: "destructive" });
    }
  });

  const resolveMutation = useMutation({
    mutationFn: async ({ logId, action, notes }: { logId: string, action: string, notes?: string }) => {
      const res = await fetch(`/api/admin/moderation-logs/${logId}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, isResolved: true, moderatorNotes: notes })
      });
      if (!res.ok) throw new Error('Failed to resolve');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-moderation-logs'] });
      toast({ title: "Resolved", description: "Moderation issue resolved" });
    }
  });

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'severe': return 'bg-red-100 text-red-700 border-red-200';
      case 'moderate': return 'bg-orange-100 text-orange-700 border-orange-200';
      default: return 'bg-yellow-100 text-yellow-700 border-yellow-200';
    }
  };

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Safety & Moderation</h2>
          <p className="text-sm text-gray-500">Review flagged content and user reports</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Flags</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats?.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-orange-50 rounded-2xl">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Unresolved</p>
          <p className="text-3xl font-black text-orange-700">{data?.stats?.unresolved || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Severe</p>
          <p className="text-3xl font-black text-red-700">{data?.stats?.severeCount || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader><CardTitle className="text-xl font-black">Flagged Content</CardTitle></CardHeader>
        <CardContent className="space-y-4">
          {data?.logs?.filter((l: any) => !l.isResolved).map((log: any) => (
            <div key={log.id} className={`p-4 border rounded-2xl flex items-center justify-between ${getSeverityColor(log.severity)}`} data-testid={`moderation-log-${log.id}`}>
              <div className="flex items-center gap-3">
                <AlertCircle className="w-5 h-5" />
                <div>
                  <p className="text-sm font-bold">{log.contentType}: {log.reason}</p>
                  <p className="text-xs opacity-70">User: {log.userName || 'Unknown'} • {log.contentPreview?.substring(0, 50)}...</p>
                </div>
              </div>
              <div className="flex gap-2">
                <Button size="sm" variant="destructive" className="rounded-xl font-bold" onClick={() => banUserMutation.mutate(log.id)} disabled={banUserMutation.isPending} data-testid={`button-ban-${log.id}`}>
                  Ban User
                </Button>
                <Button size="sm" variant="outline" className="rounded-xl font-bold" onClick={() => resolveMutation.mutate({ logId: log.id, action: 'warning_sent' })} disabled={resolveMutation.isPending} data-testid={`button-warn-${log.id}`}>
                  Send Warning
                </Button>
                <Button size="sm" variant="secondary" className="rounded-xl font-bold" onClick={() => resolveMutation.mutate({ logId: log.id, action: 'dismissed' })} disabled={resolveMutation.isPending} data-testid={`button-dismiss-${log.id}`}>
                  Dismiss
                </Button>
              </div>
            </div>
          ))}
          {(!data?.logs || data.logs.filter((l: any) => !l.isResolved).length === 0) && (
            <div className="p-8 text-center text-gray-400">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-400" />
              <p className="font-medium">No unresolved moderation issues</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function DisputeResolutionTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddDispute, setShowAddDispute] = useState(false);

  const { data, isLoading } = useQuery<{ disputes: any[], stats: any }>({
    queryKey: ['admin-disputes']
  });

  const refundMutation = useMutation({
    mutationFn: async ({ id, amount }: { id: string, amount: number }) => {
      const res = await fetch(`/api/admin/disputes/${id}/refund`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ refundAmount: amount })
      });
      if (!res.ok) throw new Error('Failed to process refund');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-disputes'] });
      toast({ title: "Refund Processed", description: "Refund has been issued to the client." });
    }
  });

  const updateMutation = useMutation({
    mutationFn: async ({ id, updates }: { id: string, updates: any }) => {
      const res = await fetch(`/api/admin/disputes/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates)
      });
      if (!res.ok) throw new Error('Failed to update dispute');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-disputes'] });
      toast({ title: "Updated", description: "Dispute status updated" });
    }
  });

  const createMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/disputes', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to create dispute');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-disputes'] });
      setShowAddDispute(false);
      toast({ title: "Created", description: "Dispute ticket created" });
    }
  });

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  const activeDisputes = data?.disputes?.filter((d: any) => d.status !== 'resolved' && d.status !== 'rejected') || [];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Dispute Resolution</h2>
          <p className="text-sm text-gray-500">Handle customer complaints and refunds</p>
        </div>
        <Dialog open={showAddDispute} onOpenChange={setShowAddDispute}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff7e29] rounded-xl font-bold" data-testid="button-add-dispute">
              <Plus className="w-4 h-4 mr-2" /> New Dispute
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Create Dispute Ticket</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              const formData = new FormData(e.currentTarget);
              createMutation.mutate({
                clientId: formData.get('clientId'),
                clientName: formData.get('clientName'),
                targetType: formData.get('targetType'),
                targetId: formData.get('targetId') || 'unknown',
                targetName: formData.get('targetName'),
                issue: formData.get('issue'),
                description: formData.get('description'),
                claimAmount: parseInt(formData.get('claimAmount') as string || '0') * 100,
                status: formData.get('status') || 'pending'
              });
            }} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Client Name</Label>
                  <Input name="clientName" placeholder="John Doe" required />
                </div>
                <div className="space-y-2">
                  <Label>Client ID</Label>
                  <Input name="clientId" placeholder="User ID" required />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Target Type</Label>
                  <Select name="targetType" defaultValue="driver">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="driver">Driver</SelectItem>
                      <SelectItem value="host">Host</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Target Name</Label>
                  <Input name="targetName" placeholder="Driver/Host name" />
                </div>
              </div>
              <div className="space-y-2">
                <Label>Issue</Label>
                <Input name="issue" placeholder="Brief issue description" required />
              </div>
              <div className="space-y-2">
                <Label>Details</Label>
                <Textarea name="description" placeholder="Full description of the dispute..." />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Claim Amount ($)</Label>
                  <Input name="claimAmount" type="number" placeholder="0.00" />
                </div>
                <div className="space-y-2">
                  <Label>Priority</Label>
                  <Select name="status" defaultValue="pending">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="pending">Normal</SelectItem>
                      <SelectItem value="urgent">Urgent</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <Button type="submit" className="w-full bg-[#ff7e29]" disabled={createMutation.isPending}>
                {createMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
                Create Dispute
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Disputes</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats?.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats?.pending || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Urgent</p>
          <p className="text-3xl font-black text-red-700">{data?.stats?.urgent || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Resolved</p>
          <p className="text-3xl font-black text-green-700">{data?.stats?.resolved || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between gap-2">
          <CardTitle className="text-xl font-black flex items-center gap-2"><Gavel className="w-6 h-6 text-red-600" /> Active Disputes</CardTitle>
          <Badge variant="destructive">{activeDisputes.length} ACTIVE</Badge>
        </CardHeader>
        <CardContent className="space-y-4">
          {activeDisputes.map((d: any) => (
            <div key={d.id} className="p-5 bg-white border-2 border-red-50 rounded-2xl shadow-sm space-y-4" data-testid={`dispute-${d.id}`}>
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="p-2 bg-red-50 rounded-lg"><AlertCircle className="w-5 h-5 text-red-600" /></div>
                  <div>
                    <h4 className="font-bold text-sm">{d.issue}</h4>
                    <p className="text-xs text-gray-500">Client: {d.clientName || 'Unknown'} vs {d.targetName || 'Unknown'} ({d.targetType})</p>
                  </div>
                </div>
                <Badge variant={d.status === 'urgent' ? 'destructive' : 'secondary'}>{d.status}</Badge>
              </div>
              {d.description && <p className="text-sm text-gray-600">{d.description}</p>}
              <div className="grid grid-cols-2 gap-4 text-xs">
                <div className="p-3 bg-gray-50 rounded-2xl">
                  <p className="text-gray-400 mb-1">Claim Amount</p>
                  <p className="font-black text-lg">${((d.claimAmount || 0) / 100).toFixed(2)}</p>
                </div>
                <div className="p-3 bg-gray-50 rounded-2xl">
                  <p className="text-gray-400 mb-1">Created</p>
                  <p className="font-bold">{d.createdAt ? new Date(d.createdAt).toLocaleDateString() : 'N/A'}</p>
                </div>
              </div>
              <div className="flex gap-2 pt-2">
                <Button size="sm" variant="default" className="flex-1 h-10 font-bold rounded-xl" onClick={() => refundMutation.mutate({ id: d.id, amount: d.claimAmount || 0 })} disabled={refundMutation.isPending} data-testid={`button-refund-${d.id}`}>
                  {refundMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <CreditCard className="w-4 h-4 mr-2" />}
                  Refund Client
                </Button>
                <Button size="sm" variant="outline" className="flex-1 h-10 font-bold rounded-xl" onClick={() => updateMutation.mutate({ id: d.id, updates: { status: 'resolved', resolution: 'Partner paid' } })} disabled={updateMutation.isPending} data-testid={`button-resolve-${d.id}`}>
                  Pay Partner
                </Button>
                <Button size="sm" variant="secondary" className="h-10 font-bold rounded-xl" onClick={() => updateMutation.mutate({ id: d.id, updates: { status: 'rejected', resolution: 'Dismissed' } })} disabled={updateMutation.isPending} data-testid={`button-reject-${d.id}`}>
                  Dismiss
                </Button>
              </div>
            </div>
          ))}
          {activeDisputes.length === 0 && (
            <div className="p-8 text-center text-gray-400">
              <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-400" />
              <p className="font-medium">No active disputes</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}

function PaymentsTab({ analytics }: { analytics?: Analytics }) {
  const { toast } = useToast()

  const handleExportLedger = () => {
    toast({ title: "Exporting Ledger", description: "Generating financial report for download..." })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-none shadow-sm bg-blue-50/50 rounded-3xl">
          <p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Pending Payouts</p>
          <p className="text-3xl font-black">$12,450</p>
        </Card>
        <Card className="p-6 border-none shadow-sm bg-green-50/50 rounded-3xl">
          <p className="text-[10px] text-green-600 font-black uppercase tracking-widest">Total Revenue</p>
          <p className="text-3xl font-black text-green-600">${((analytics?.revenue.total || 0) / 100).toLocaleString()}</p>
        </Card>
        <Card className="p-6 border-none shadow-sm bg-red-50/50 rounded-3xl">
          <p className="text-[10px] text-red-600 font-black uppercase tracking-widest">Refunds Processed</p>
          <p className="text-3xl font-black text-red-500">$1,120</p>
        </Card>
      </div>
      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl font-black">Financial Ledger</CardTitle>
          <Button size="sm" variant="outline" className="rounded-xl" onClick={handleExportLedger}><DollarSign className="w-4 h-4 mr-2" /> Export</Button>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {analytics?.recentTransfers?.slice(0, 4).map((booking, i) => (
              <div key={i} className="py-4 flex justify-between items-center text-sm group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center"><CreditCard className="w-5 h-5 text-green-600" /></div>
                  <div>
                    <p className="font-bold">{booking.pickup} → {booking.dropoff}</p>
                    <p className="text-[10px] text-gray-400">{booking.date} • {booking.paymentMethod || 'Pending'}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-black text-green-600">+${((booking.estimatedPrice || 0) / 100).toFixed(0)}</p>
                  <Badge variant="outline" className="text-[10px] font-bold">{booking.paymentStatus || 'Pending'}</Badge>
                </div>
              </div>
            )) || (
              <div className="py-8 text-center text-gray-500">
                No transactions yet
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const { data, isLoading } = useQuery<{ settings: any[] }>({
    queryKey: ['admin-platform-settings']
  });

  const [formData, setFormData] = useState<Record<string, string>>({});

  const saveMutation = useMutation({
    mutationFn: async (settings: { key: string, value: string, type?: string, category?: string }[]) => {
      await Promise.all(settings.map(async (setting) => {
        const res = await fetch('/api/admin/platform-settings', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            settingKey: setting.key,
            settingValue: setting.value,
            settingType: setting.type || 'string',
            category: setting.category || 'general'
          })
        });
        if (!res.ok) throw new Error('Failed to save setting');
        return res.json();
      }));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-platform-settings'] });
      toast({ title: "Saved", description: "Platform settings updated successfully" });
    },
    onError: () => {
      toast({ title: "Error", description: "Failed to save settings", variant: "destructive" });
    }
  });

  const getSetting = (key: string, defaultValue: string = '') => {
    if (formData[key] !== undefined) return formData[key];
    const setting = data?.settings?.find((s: any) => s.settingKey === key);
    return setting?.settingValue || defaultValue;
  };

  const updateSetting = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = () => {
    const settingsToSave = [
      { key: 'commission_rate', value: getSetting('commission_rate', '20'), type: 'number', category: 'financial' },
      { key: 'settlement_currency', value: getSetting('settlement_currency', 'USD'), type: 'string', category: 'financial' },
      { key: 'whatsapp_enabled', value: getSetting('whatsapp_enabled', 'true'), type: 'boolean', category: 'notifications' },
      { key: 'two_factor_required', value: getSetting('two_factor_required', 'true'), type: 'boolean', category: 'security' },
    ];
    saveMutation.mutate(settingsToSave);
  };

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader><CardTitle className="text-xl font-black">Enterprise Controls</CardTitle></CardHeader>
        <CardContent className="space-y-8">
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-2">
              <Label className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Global Commission (%)</Label>
              <Input 
                value={getSetting('commission_rate', '20')} 
                onChange={(e) => updateSetting('commission_rate', e.target.value)} 
                type="number" 
                className="h-14 text-xl font-black rounded-2xl bg-[#f8f9fa] border-none" 
                data-testid="input-commission-rate"
              />
            </div>
            <div className="space-y-2">
              <Label className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Settlement Currency</Label>
              <Select value={getSetting('settlement_currency', 'USD')} onValueChange={(v) => updateSetting('settlement_currency', v)}>
                <SelectTrigger className="h-14 font-bold rounded-2xl bg-[#f8f9fa] border-none" data-testid="select-currency">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="USD">USD - US Dollar</SelectItem>
                  <SelectItem value="KES">KES - Kenyan Shilling</SelectItem>
                  <SelectItem value="EUR">EUR - Euro</SelectItem>
                  <SelectItem value="GBP">GBP - British Pound</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="pt-8 border-t border-gray-100 space-y-4">
            <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-gray-400">Connectivity & Alerts</h4>
            <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl">
              <div><p className="text-sm font-bold">WhatsApp Operations Hook</p><p className="text-[10px] text-gray-500">Fleet & Booking notifications</p></div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={getSetting('whatsapp_enabled', 'true') === 'true'} 
                  onChange={(e) => updateSetting('whatsapp_enabled', e.target.checked ? 'true' : 'false')}
                  className="rounded"
                  data-testid="checkbox-whatsapp"
                />
                <Badge className={getSetting('whatsapp_enabled', 'true') === 'true' ? 'bg-green-600' : 'bg-gray-400'}>
                  {getSetting('whatsapp_enabled', 'true') === 'true' ? 'Active' : 'Disabled'}
                </Badge>
              </div>
            </div>
            <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl">
              <div><p className="text-sm font-bold">Two-Factor Auth</p><p className="text-[10px] text-gray-500">Mandatory for Super Admins</p></div>
              <div className="flex items-center gap-2">
                <input 
                  type="checkbox" 
                  checked={getSetting('two_factor_required', 'true') === 'true'} 
                  onChange={(e) => updateSetting('two_factor_required', e.target.checked ? 'true' : 'false')}
                  className="rounded"
                  data-testid="checkbox-2fa"
                />
                <Badge className={getSetting('two_factor_required', 'true') === 'true' ? 'bg-blue-600' : 'bg-gray-400'}>
                  {getSetting('two_factor_required', 'true') === 'true' ? 'Enforced' : 'Disabled'}
                </Badge>
              </div>
            </div>
          </div>
          <Button 
            className="w-full bg-[#ff7e29] h-16 text-lg font-black rounded-2xl shadow-2xl shadow-orange-200" 
            onClick={handleSave}
            disabled={saveMutation.isPending}
            data-testid="button-save-settings"
          >
            {saveMutation.isPending ? <Loader2 className="w-5 h-5 animate-spin mr-2" /> : null}
            Save Platform Configuration
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

function SystemHealthTab() {
  const { data, isLoading, refetch } = useQuery<any>({
    queryKey: ['admin-system-health'],
    refetchInterval: 30000
  });

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'healthy': return 'bg-green-500';
      case 'degraded': return 'bg-yellow-500';
      default: return 'bg-red-500';
    }
  };

  const getProgressColor = (value: number) => {
    if (value < 50) return 'bg-green-500';
    if (value < 80) return 'bg-yellow-500';
    return 'bg-red-500';
  };

  if (isLoading) {
    return <div className="flex items-center justify-center py-20"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>;
  }

  const metrics = data?.metrics || { cpuLoad: 0, memoryUsage: 0, networkBandwidth: 0, activeConnections: 0, pendingJobs: 0 };
  const services = data?.services || { api: 'unknown', database: 'unknown', stripe: 'unknown', cdn: 'unknown' };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">System Health</h2>
          <p className="text-sm text-gray-500">Real-time monitoring and status</p>
        </div>
        <Button variant="outline" className="rounded-xl" onClick={() => refetch()} data-testid="button-refresh-health">
          <RefreshCw className="w-4 h-4 mr-2" /> Refresh
        </Button>
      </div>

      <div className="grid md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <div className="flex items-center justify-between mb-2">
            <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">System Status</p>
            <div className={`w-3 h-3 rounded-full ${data?.status === 'operational' ? 'bg-green-500' : 'bg-red-500'} animate-pulse`} />
          </div>
          <p className="text-2xl font-black text-gray-900 capitalize">{data?.status || 'Unknown'}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Active Connections</p>
          <p className="text-2xl font-black text-blue-600">{metrics.activeConnections}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Pending Jobs</p>
          <p className="text-2xl font-black text-orange-600">{metrics.pendingJobs}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Last Check</p>
          <p className="text-lg font-bold text-gray-600">{data?.timestamp ? new Date(data.timestamp).toLocaleTimeString() : 'N/A'}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader><CardTitle className="text-xl font-black">Resource Usage</CardTitle></CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">CPU Load</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4">
                <div className={`h-full ${getProgressColor(metrics.cpuLoad)} transition-all`} style={{ width: `${metrics.cpuLoad}%` }} />
              </div>
              <p className="text-4xl font-black">{metrics.cpuLoad}%</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Memory</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4">
                <div className={`h-full ${getProgressColor(metrics.memoryUsage)} transition-all`} style={{ width: `${metrics.memoryUsage}%` }} />
              </div>
              <p className="text-4xl font-black">{metrics.memoryUsage}%</p>
            </div>
            <div className="p-6 rounded-2xl bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Network</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4">
                <div className="h-full bg-purple-500 transition-all" style={{ width: `${Math.min(metrics.networkBandwidth * 5, 100)}%` }} />
              </div>
              <p className="text-4xl font-black">{metrics.networkBandwidth}<span className="text-sm font-bold">MB/s</span></p>
            </div>
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader><CardTitle className="text-xl font-black">Service Status</CardTitle></CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-4 gap-4">
            {Object.entries(services).map(([service, status]) => (
              <div key={service} className="p-4 rounded-2xl bg-gray-50 flex items-center justify-between">
                <div>
                  <p className="font-bold capitalize">{service}</p>
                  <p className="text-xs text-gray-500 capitalize">{String(status)}</p>
                </div>
                <div className={`w-3 h-3 rounded-full ${getStatusColor(String(status))}`} />
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      <div className="p-8 rounded-[2rem] bg-blue-900 text-white flex flex-wrap justify-between items-center gap-4">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center"><Globe className="w-8 h-8" /></div>
          <div>
            <h4 className="text-2xl font-black">Global CDN Nodes</h4>
            <p className="text-white/60 font-medium">All nodes functioning across regions</p>
          </div>
        </div>
        <Badge className="bg-white text-blue-900 font-bold px-4 py-2">{services.cdn === 'healthy' ? 'Optimized' : 'Check Required'}</Badge>
      </div>
    </div>
  );
}

interface ClientBooking {
  id: string;
  type: string;
  title: string;
  price: number | null;
  status: string;
  userId: string;
  displayUserId: string;
  date?: string;
  createdAt: string | null;
}

interface ClientBookingsData {
  allBookings: ClientBooking[];
  stats: {
    totalBookings: number;
    pendingBookings: number;
    completedBookings: number;
    totalRevenue: number;
  };
}

function ClientBookingsTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()
  const [filter, setFilter] = useState<string>("all")
  const [searchTerm, setSearchTerm] = useState("")

  const { data, isLoading } = useQuery<ClientBookingsData>({
    queryKey: ['admin-client-bookings'],
    queryFn: async () => {
      const res = await fetch('/api/admin/client-bookings');
      if (!res.ok) throw new Error('Failed to fetch bookings');
      return res.json();
    }
  });

  const statusMutation = useMutation({
    mutationFn: async ({ type, id, status }: { type: string, id: string, status: string }) => {
      const res = await fetch(`/api/admin/bookings/${type}/${id}/status`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status })
      });
      if (!res.ok) throw new Error('Failed to update status');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-client-bookings'] });
      toast({ title: "Status Updated", description: "Booking status has been updated." });
    }
  });

  const filteredBookings = data?.allBookings?.filter(booking => {
    const matchesFilter = filter === "all" || booking.type === filter;
    const matchesSearch = booking.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          booking.userId.toLowerCase().includes(searchTerm.toLowerCase());
    return matchesFilter && matchesSearch;
  }) || [];

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'transfer': return <Car className="w-5 h-5" />;
      case 'safari': return <Map className="w-5 h-5" />;
      case 'experience': return <Globe className="w-5 h-5" />;
      default: return <Calendar className="w-5 h-5" />;
    }
  };

  const getTypeColor = (type: string) => {
    switch (type) {
      case 'transfer': return 'bg-orange-100 text-orange-600';
      case 'safari': return 'bg-blue-100 text-blue-600';
      case 'experience': return 'bg-green-100 text-green-600';
      default: return 'bg-gray-100 text-gray-600';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800';
      case 'confirmed': return 'bg-blue-100 text-blue-800';
      case 'completed': return 'bg-green-100 text-green-800';
      case 'cancelled': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const handleExportReceiptPDF = (booking: ClientBooking) => {
    try {
      const doc = new jsPDF();
      const pageWidth = doc.internal.pageSize.getWidth();
      
      doc.setFillColor(255, 126, 41);
      doc.rect(0, 0, pageWidth, 50, 'F');
      
      doc.setTextColor(255, 255, 255);
      doc.setFontSize(24);
      doc.setFont('helvetica', 'bold');
      doc.text('JAMBO XPRESS', pageWidth / 2, 25, { align: 'center' });
      doc.setFontSize(12);
      doc.text('Booking Receipt', pageWidth / 2, 38, { align: 'center' });
      
      let y = 70;
      doc.setTextColor(0, 0, 0);
      
      doc.setFontSize(14);
      doc.setFont('helvetica', 'bold');
      doc.text('Booking Details', 20, y);
      y += 15;
      
      doc.setFontSize(10);
      doc.setFont('helvetica', 'normal');
      
      const details = [
        ['Booking ID:', booking.id || 'N/A'],
        ['Service Type:', booking.type.toUpperCase()],
        ['Description:', booking.title],
        ['Status:', booking.status.toUpperCase()],
        ['Customer ID:', booking.displayUserId || 'N/A'],
        ['Booking Date:', booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'N/A'],
        ['Amount:', `$${((booking.price || 0) / 100).toFixed(2)}`],
      ];
      
      details.forEach(([label, value]) => {
        doc.setFont('helvetica', 'bold');
        doc.text(label, 20, y);
        doc.setFont('helvetica', 'normal');
        doc.text(String(value), 80, y);
        y += 10;
      });
      
      y += 20;
      doc.setDrawColor(255, 126, 41);
      doc.setLineWidth(0.5);
      doc.line(20, y, pageWidth - 20, y);
      y += 15;
      
      doc.setFontSize(12);
      doc.setFont('helvetica', 'bold');
      doc.text('Total Amount:', 20, y);
      doc.setTextColor(255, 126, 41);
      doc.text(`$${((booking.price || 0) / 100).toFixed(2)}`, pageWidth - 20, y, { align: 'right' });
      
      y += 30;
      doc.setTextColor(128, 128, 128);
      doc.setFontSize(9);
      doc.setFont('helvetica', 'normal');
      doc.text('Thank you for choosing Jambo Xpress!', pageWidth / 2, y, { align: 'center' });
      doc.text('For inquiries, contact support@jambotxpress.com', pageWidth / 2, y + 10, { align: 'center' });
      
      doc.save(`jambo-xpress-receipt-${booking.id || 'booking'}.pdf`);
      toast({ title: "Receipt Generated", description: "PDF receipt has been downloaded." });
    } catch (error) {
      console.error('Receipt PDF error:', error);
      toast({ title: "Export Failed", description: "Could not generate receipt.", variant: "destructive" });
    }
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Bookings</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats.totalBookings || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats.pendingBookings || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Completed</p>
          <p className="text-3xl font-black text-green-700">{data?.stats.completedBookings || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Total Revenue</p>
          <p className="text-3xl font-black text-blue-700">${((data?.stats.totalRevenue || 0) / 100).toLocaleString()}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <User className="w-6 h-6 text-[#ff7e29]" /> All Client Bookings
            </CardTitle>
            <p className="text-xs text-gray-400 font-medium mt-1">Manage all bookings across the platform</p>
          </div>
          <div className="flex gap-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <Input 
                placeholder="Search bookings..." 
                className="pl-9 h-10 w-64 rounded-xl bg-gray-50 border-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <Select value={filter} onValueChange={setFilter}>
              <SelectTrigger className="w-40 h-10 rounded-xl bg-gray-50 border-none">
                <SelectValue placeholder="Filter by type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="transfer">Transfers</SelectItem>
                <SelectItem value="safari">Safaris</SelectItem>
                <SelectItem value="experience">Experiences</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {filteredBookings.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <Calendar className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No bookings found</p>
                <p className="text-sm">Bookings will appear here when clients make reservations</p>
              </div>
            ) : (
              filteredBookings.map((booking) => (
                <div key={booking.id} className="p-4 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${getTypeColor(booking.type)}`}>
                      {getTypeIcon(booking.type)}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{booking.title}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span className="uppercase tracking-widest font-bold">{booking.type}</span>
                        <span>•</span>
                        <span>{booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'N/A'}</span>
                        <span>•</span>
                        <span className="text-gray-400">User: {booking.displayUserId || 'Unknown'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="font-black text-[#ff7e29]">${((booking.price || 0) / 100).toFixed(0)}</p>
                      <Badge className={`${getStatusColor(booking.status)} border-none font-bold text-[10px]`}>
                        {booking.status}
                      </Badge>
                    </div>
                    <Select 
                      value={booking.status}
                      onValueChange={(status) => statusMutation.mutate({ type: booking.type, id: booking.id, status })}
                    >
                      <SelectTrigger className="w-32 h-9 rounded-xl text-xs">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="pending">Pending</SelectItem>
                        <SelectItem value="confirmed">Confirmed</SelectItem>
                        <SelectItem value="completed">Completed</SelectItem>
                        <SelectItem value="cancelled">Cancelled</SelectItem>
                      </SelectContent>
                    </Select>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="rounded-xl"
                      onClick={() => handleExportReceiptPDF(booking)}
                      data-testid={`button-receipt-${booking.id}`}
                    >
                      <Download className="w-3 h-3 mr-1" />
                      Receipt
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function ClientHistoryTab() {
  const { toast } = useToast()
  
  const { data, isLoading } = useQuery<ClientBookingsData>({
    queryKey: ['admin-client-bookings'],
    queryFn: async () => {
      const res = await fetch('/api/admin/client-bookings');
      if (!res.ok) throw new Error('Failed to fetch bookings');
      return res.json();
    }
  });

  const completedBookings = data?.allBookings?.filter(b => b.status === 'completed') || [];
  
  const handleExportHistory = () => {
    toast({ title: "Exporting History", description: "Generating booking history report..." });
  };

  const handleDownloadReceipt = (id: string) => {
    toast({ title: "Downloading Receipt", description: `Generating receipt for booking ${id.slice(0, 8)}...` });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black flex items-center gap-2">
              <History className="w-6 h-6 text-purple-600" /> Booking History
            </CardTitle>
            <p className="text-xs text-gray-400 font-medium mt-1">View completed bookings and download receipts</p>
          </div>
          <Button variant="outline" className="rounded-xl font-bold" onClick={handleExportHistory}>
            <Download className="w-4 h-4 mr-2" /> Export All
          </Button>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {completedBookings.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <History className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No completed bookings</p>
                <p className="text-sm">Completed bookings will appear here</p>
              </div>
            ) : (
              completedBookings.map((booking) => (
                <div key={booking.id} className="p-4 rounded-2xl bg-gray-50 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-green-100 flex items-center justify-center text-green-600">
                      <CheckCircle className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{booking.title}</p>
                      <p className="text-xs text-gray-500">
                        Completed on {booking.createdAt ? new Date(booking.createdAt).toLocaleDateString() : 'N/A'}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <p className="font-black text-green-600">${((booking.price || 0) / 100).toFixed(0)}</p>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-xl font-bold"
                      onClick={() => handleDownloadReceipt(booking.id)}
                    >
                      <Download className="w-4 h-4 mr-2" /> Receipt
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface Subscription {
  id: string;
  userId: string;
  plan: string;
  status: string;
  startDate: string | null;
  endDate: string | null;
  createdAt: string | null;
}

interface SubscriptionsData {
  subscriptions: Subscription[];
  stats: {
    total: number;
    active: number;
    expired: number;
  };
}

interface SubscriptionPlan {
  id: string;
  name: string;
  price: number;
  interval: string;
  features: string[];
  active: boolean;
}

function FleetManagementTab() {
  const [showAddVehicle, setShowAddVehicle] = useState(false);
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data: fleetData, isLoading } = useQuery<{ vehicles: any[] }>({
    queryKey: ['admin-vehicles'],
    queryFn: async () => {
      const res = await fetch('/api/admin/vehicles');
      if (!res.ok) throw new Error('Failed to fetch vehicles');
      return res.json();
    }
  });

  const addVehicleMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/vehicles', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to add vehicle');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-vehicles'] });
      setShowAddVehicle(false);
      toast({ title: "Success", description: "Vehicle added to fleet" });
    }
  });

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Fleet Management</h2>
          <p className="text-sm text-gray-500 font-medium">Manage company and host-owned vehicles</p>
        </div>
        <Dialog open={showAddVehicle} onOpenChange={setShowAddVehicle}>
          <DialogTrigger asChild>
            <Button className="bg-[#ff7e29] rounded-xl font-bold">
              <Plus className="w-4 h-4 mr-2" /> Add Vehicle
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Add New Vehicle</DialogTitle>
            </DialogHeader>
            <form onSubmit={(e) => {
              e.preventDefault();
              addVehicleMutation.mutate(Object.fromEntries(new FormData(e.currentTarget)));
            }} className="space-y-4 pt-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label>Plate Number</Label>
                  <Input name="plate" placeholder="KDD 123X" required />
                </div>
                <div className="space-y-2">
                  <Label>Vehicle Type</Label>
                  <Select name="type" defaultValue="sedan">
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="sedan">Luxury Sedan</SelectItem>
                      <SelectItem value="suv">Executive SUV</SelectItem>
                      <SelectItem value="van">Tour Van</SelectItem>
                      <SelectItem value="bus">Coaster Bus</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <div className="space-y-2">
                <Label>Image URL</Label>
                <Input name="imageUrl" placeholder="https://..." />
              </div>
              <Button type="submit" className="w-full bg-[#ff7e29]" disabled={addVehicleMutation.isPending}>
                Save Vehicle
              </Button>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
        {fleetData?.vehicles.map((v: any) => (
          <Card key={v.id} className="overflow-hidden border-none shadow-sm rounded-2xl bg-gray-50">
            <div className="aspect-video bg-gray-200">
              {v.imageUrl ? <img src={v.imageUrl} className="w-full h-full object-cover" /> : <div className="w-full h-full flex items-center justify-center text-gray-400"><Car className="w-12 h-12" /></div>}
            </div>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-black text-gray-900">{v.plate}</h3>
                <Badge className="bg-white text-gray-600 border-gray-200 uppercase text-[10px]">{v.type}</Badge>
              </div>
              <p className="text-xs text-gray-500 font-medium">{v.driverName || 'No driver assigned'}</p>
            </CardContent>
          </Card>
        ))}
      </div>
    </Card>
  )
}

function SubscriptionsManagementTab() {
  const [activeSection, setActiveSection] = useState<'virtual' | 'placements'>('virtual');

  const { data: userSubs, isLoading: subsLoading } = useQuery<any[]>({
    queryKey: ['/api/admin/user-subscriptions']
  });

  const { data: placementPurchases, isLoading: placementsLoading } = useQuery<any[]>({
    queryKey: ['/api/admin/placement-purchases']
  });

  const isLoading = subsLoading || placementsLoading;

  const virtualStats = {
    total: userSubs?.length || 0,
    active: userSubs?.filter((s: any) => s.subscriptionStatus === 'active').length || 0,
    expired: userSubs?.filter((s: any) => s.subscriptionStatus !== 'active').length || 0
  };

  const placementStats = {
    total: placementPurchases?.length || 0,
    active: placementPurchases?.filter((p: any) => p.status === 'active').length || 0,
    pending: placementPurchases?.filter((p: any) => p.status === 'pending').length || 0
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Subscription Management</h2>
          <p className="text-sm text-gray-500 font-medium">Monitor virtual passes and paid placements</p>
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-md" data-testid="card-virtual-total">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Virtual Passes</p>
          <p className="text-3xl font-black text-blue-700">{virtualStats.total}</p>
          <p className="text-xs text-blue-500">{virtualStats.active} active</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-purple-50 rounded-md" data-testid="card-placements-total">
          <p className="text-[10px] font-black text-purple-600 uppercase tracking-widest">Paid Placements</p>
          <p className="text-3xl font-black text-purple-700">{placementStats.total}</p>
          <p className="text-xs text-purple-500">{placementStats.active} active</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-md" data-testid="card-active-subs">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Total Active</p>
          <p className="text-3xl font-black text-green-700">{virtualStats.active + placementStats.active}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-orange-50 rounded-md" data-testid="card-pending">
          <p className="text-[10px] font-black text-orange-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-orange-700">{placementStats.pending}</p>
        </Card>
      </div>

      <div className="flex gap-2">
        <Button 
          variant={activeSection === 'virtual' ? 'default' : 'outline'}
          className={activeSection === 'virtual' ? 'bg-[#ff7e29]' : ''}
          onClick={() => setActiveSection('virtual')}
          data-testid="button-section-virtual"
        >
          <Play className="w-4 h-4 mr-2" /> Virtual Experiences
        </Button>
        <Button 
          variant={activeSection === 'placements' ? 'default' : 'outline'}
          className={activeSection === 'placements' ? 'bg-[#ff7e29]' : ''}
          onClick={() => setActiveSection('placements')}
          data-testid="button-section-placements"
        >
          <Gem className="w-4 h-4 mr-2" /> Paid Placements
        </Button>
      </div>

      {isLoading ? (
        <div className="flex justify-center py-10"><Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" /></div>
      ) : activeSection === 'virtual' ? (
        <Card className="border-none shadow-sm rounded-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-black flex items-center gap-2">
              <Play className="w-5 h-5 text-blue-600" /> Virtual Experience Subscriptions
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(!userSubs || userSubs.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Play className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Virtual Subscriptions</p>
                <p className="text-sm">Virtual experience subscriptions will appear here when users subscribe</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">User</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Plan</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Expires</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {userSubs.map((sub: any, i: number) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors" data-testid={`row-virtual-sub-${i}`}>
                        <td className="px-4 py-3">
                          <div>
                            <p className="font-bold text-gray-900">{sub.username || sub.email || 'User'}</p>
                            <p className="text-xs text-gray-400">{sub.id?.slice(0, 8)}...</p>
                          </div>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={`${sub.accessLevel === 'premium' ? 'bg-purple-100 text-purple-700' : 'bg-blue-100 text-blue-700'}`}>
                            {sub.accessLevel || 'Basic'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3">
                          <Badge className={`${sub.subscriptionStatus === 'active' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}`}>
                            {sub.subscriptionStatus || 'inactive'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {sub.subscriptionExpiresAt ? new Date(sub.subscriptionExpiresAt).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      ) : (
        <Card className="border-none shadow-sm rounded-md bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-black flex items-center gap-2">
              <Gem className="w-5 h-5 text-purple-600" /> Paid Placement Purchases
            </CardTitle>
          </CardHeader>
          <CardContent>
            {(!placementPurchases || placementPurchases.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Gem className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Placement Purchases</p>
                <p className="text-sm">Host placement purchases will appear here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Host</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Tier</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Expires</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {placementPurchases.map((purchase: any, i: number) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors" data-testid={`row-placement-${i}`}>
                        <td className="px-4 py-3">
                          <p className="font-bold text-gray-900">{purchase.hostId?.slice(0, 8)}...</p>
                        </td>
                        <td className="px-4 py-3">
                          <Badge style={{ backgroundColor: purchase.tier?.badgeColor || '#6b7280' }} className="text-white">
                            {purchase.tier?.displayName || 'Unknown'}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 text-sm text-gray-600 capitalize">{purchase.listingType}</td>
                        <td className="px-4 py-3">
                          <Badge className={`${
                            purchase.status === 'active' ? 'bg-green-100 text-green-700' :
                            purchase.status === 'pending' ? 'bg-yellow-100 text-yellow-700' :
                            purchase.status === 'expired' ? 'bg-gray-100 text-gray-600' :
                            'bg-red-100 text-red-700'
                          }`}>
                            {purchase.status}
                          </Badge>
                        </td>
                        <td className="px-4 py-3 font-bold text-[#ff7e29]">${(purchase.amountPaid / 100).toFixed(2)}</td>
                        <td className="px-4 py-3 text-sm text-gray-600">
                          {purchase.endDate ? new Date(purchase.endDate).toLocaleDateString() : 'N/A'}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </CardContent>
        </Card>
      )}
    </div>
  )
}

function VirtualPassesTab() {
  const { toast } = useToast()

  const { data, isLoading } = useQuery<SubscriptionsData>({
    queryKey: ['admin-subscriptions'],
    queryFn: async () => {
      const res = await fetch('/api/admin/subscriptions');
      if (!res.ok) throw new Error('Failed to fetch subscriptions');
      return res.json();
    }
  });

  const handleManageSubscription = (id: string) => {
    toast({ title: "Manage Subscription", description: `Opening subscription ${id.slice(0, 8)} management...` });
  };

  const handleRefundSubscription = (id: string) => {
    toast({ title: "Refund Initiated", description: `Processing refund for subscription ${id.slice(0, 8)}...` });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Passes</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Active</p>
          <p className="text-3xl font-black text-green-700">{data?.stats.active || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Expired</p>
          <p className="text-3xl font-black text-red-700">{data?.stats.expired || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-2">
            <Play className="w-6 h-6 text-blue-600" /> Virtual Pass Subscriptions
          </CardTitle>
          <p className="text-xs text-gray-400 font-medium">Manage client access to virtual safaris and tours</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(!data?.subscriptions || data.subscriptions.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Play className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Virtual Passes</p>
                <p className="text-sm">Virtual pass subscriptions will appear here</p>
              </div>
            ) : (
              data.subscriptions.map((sub) => (
                <div key={sub.id} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      sub.status === 'active' ? 'bg-green-100 text-green-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Play className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{sub.plan} Pass</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>User: {sub.userId.slice(0, 8)}...</span>
                        <span>•</span>
                        <span>Started: {sub.startDate ? new Date(sub.startDate).toLocaleDateString() : 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={sub.status === 'active' ? 'bg-green-100 text-green-800' : 'bg-gray-100 text-gray-800'}>
                      {sub.status}
                    </Badge>
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="rounded-xl"
                      onClick={() => handleManageSubscription(sub.id)}
                    >
                      Manage
                    </Button>
                    <Button 
                      variant="ghost" 
                      size="sm" 
                      className="rounded-xl text-red-500 hover:text-red-600 hover:bg-red-50"
                      onClick={() => handleRefundSubscription(sub.id)}
                    >
                      Refund
                    </Button>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>

      <Card className="border-none shadow-sm rounded-[2rem] bg-gradient-to-br from-blue-600 to-blue-700 text-white p-8">
        <div className="flex items-center gap-6">
          <div className="w-16 h-16 rounded-2xl bg-white/20 flex items-center justify-center">
            <Play className="w-8 h-8" />
          </div>
          <div>
            <h3 className="text-2xl font-black mb-1">Virtual Safari Platform</h3>
            <p className="text-blue-100">Live 4K streaming to viewers worldwide. Monitor active sessions and manage access.</p>
          </div>
        </div>
      </Card>
    </div>
  );
}

interface Host {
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
  createdAt: string | null;
}

interface HostsData {
  hosts: Host[];
  stats: {
    total: number;
    pending: number;
    verified: number;
  };
}

function HostVerificationTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery<HostsData>({
    queryKey: ['admin-hosts'],
    queryFn: async () => {
      const res = await fetch('/api/admin/hosts');
      if (!res.ok) throw new Error('Failed to fetch hosts');
      return res.json();
    }
  });

  const verifyMutation = useMutation({
    mutationFn: async ({ id, verified, status }: { id: string; verified: boolean; status: string }) => {
      const res = await fetch(`/api/admin/hosts/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verified, status })
      });
      if (!res.ok) throw new Error('Failed to verify host');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-hosts'] });
      toast({ title: "Host Updated", description: "Verification status has been updated." });
    }
  });

  const handleVerify = (id: string, verified: boolean) => {
    verifyMutation.mutate({ id, verified, status: verified ? 'approved' : 'rejected' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Hosts</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats.pending || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Verified</p>
          <p className="text-3xl font-black text-green-700">{data?.stats.verified || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-2">
            <UserCheck className="w-6 h-6 text-blue-600" /> Host Verification Queue
          </CardTitle>
          <p className="text-xs text-gray-400 font-medium">Review and approve host applications</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(!data?.hosts || data.hosts.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <UserCheck className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Hosts</p>
                <p className="text-sm">Host applications will appear here</p>
              </div>
            ) : (
              data.hosts.map((host) => (
                <div key={host.id} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      host.verified ? 'bg-green-100 text-green-600' : 
                      host.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{host.name}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>{host.location || 'Location unknown'}</span>
                        <span>•</span>
                        <span>{host.specialization || 'General'}</span>
                        <span>•</span>
                        <span>Docs: {host.documentStatus}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={host.verified ? 'bg-green-100 text-green-800' : 
                      host.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 'bg-gray-100 text-gray-800'}>
                      {host.verified ? 'Verified' : host.status}
                    </Badge>
                    {!host.verified && (
                      <>
                        <Button 
                          size="sm" 
                          className="rounded-xl bg-green-600 hover:bg-green-700"
                          onClick={() => handleVerify(host.id, true)}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm" 
                          className="rounded-xl text-red-500 border-red-200 hover:bg-red-50"
                          onClick={() => handleVerify(host.id, false)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {host.verified && (
                      <Button 
                        variant="ghost"
                        size="sm" 
                        className="rounded-xl text-gray-500"
                        onClick={() => handleVerify(host.id, false)}
                      >
                        Revoke
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

function DriverVerificationTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery<{ drivers: any[]; stats: any }>({
    queryKey: ['admin-drivers'],
    queryFn: async () => {
      const res = await fetch('/api/admin/drivers');
      if (!res.ok) throw new Error('Failed to fetch drivers');
      return res.json();
    }
  });

  const verifyMutation = useMutation({
    mutationFn: async ({ id, verified, status }: { id: string; verified: boolean; status: string }) => {
      const res = await fetch(`/api/admin/drivers/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ verified, status })
      });
      if (!res.ok) throw new Error('Failed to verify driver');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-drivers'] });
      toast({ title: "Driver Updated", description: "Verification status has been updated." });
    }
  });

  const handleVerify = (id: string, verified: boolean) => {
    verifyMutation.mutate({ id, verified, status: verified ? 'online' : 'suspended' });
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Drivers</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats?.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{data?.stats?.pending || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Verified</p>
          <p className="text-3xl font-black text-green-700">{data?.stats?.verified || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Online Now</p>
          <p className="text-3xl font-black text-blue-700">{data?.stats?.online || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-2">
            <Car className="w-6 h-6 text-[#ff7e29]" /> Driver Verification Queue
          </CardTitle>
          <p className="text-xs text-gray-400 font-medium">Review driver applications and documentation</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(!data?.drivers || data.drivers.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <Car className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Drivers</p>
                <p className="text-sm">Driver applications will appear here</p>
              </div>
            ) : (
              data.drivers.map((driver: any) => (
                <div key={driver.id} className="p-4 rounded-2xl border border-gray-100 flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                      driver.verified ? 'bg-green-100 text-green-600' : 
                      driver.status === 'pending' ? 'bg-yellow-100 text-yellow-600' : 'bg-gray-100 text-gray-600'
                    }`}>
                      <Car className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="font-bold text-gray-900">{driver.name}</p>
                      <div className="flex items-center gap-2 text-xs text-gray-500 mt-1">
                        <span>{driver.vehicle || 'No vehicle'}</span>
                        <span>•</span>
                        <span>{driver.city || 'City unknown'}</span>
                        <span>•</span>
                        <span>Rating: {driver.rating || 'N/A'}</span>
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    <Badge className={driver.verified ? 'bg-green-100 text-green-800' : 
                      driver.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                      driver.status === 'online' ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'}>
                      {driver.verified ? 'Verified' : driver.status}
                    </Badge>
                    {!driver.verified && (
                      <>
                        <Button 
                          size="sm" 
                          className="rounded-xl bg-green-600 hover:bg-green-700"
                          onClick={() => handleVerify(driver.id, true)}
                        >
                          Approve
                        </Button>
                        <Button 
                          variant="outline"
                          size="sm" 
                          className="rounded-xl text-red-500 border-red-200 hover:bg-red-50"
                          onClick={() => handleVerify(driver.id, false)}
                        >
                          Reject
                        </Button>
                      </>
                    )}
                    {driver.verified && (
                      <Button 
                        variant="ghost"
                        size="sm" 
                        className="rounded-xl text-gray-500"
                        onClick={() => handleVerify(driver.id, false)}
                      >
                        Suspend
                      </Button>
                    )}
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface ProfileRequest {
  id: string;
  userId: string;
  userType: string;
  fieldName: string;
  oldValue: string;
  newValue: string;
  status: string;
  adminNote: string | null;
  createdAt: string | null;
  reviewedAt: string | null;
}

interface ProfileRequestsData {
  requests: ProfileRequest[];
  stats: {
    total: number;
    pending: number;
  };
}

function ProfileRequestsTab() {
  const { toast } = useToast()
  const queryClient = useQueryClient()

  const { data, isLoading } = useQuery<ProfileRequestsData>({
    queryKey: ['admin-profile-requests'],
    queryFn: async () => {
      const res = await fetch('/api/admin/profile-requests');
      if (!res.ok) throw new Error('Failed to fetch profile requests');
      return res.json();
    }
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/profile-requests/${id}/approve`, {
        method: 'POST'
      });
      if (!res.ok) throw new Error('Failed to approve request');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-profile-requests'] });
      toast({ title: "Request Approved", description: "The contact change has been applied." });
    }
  });

  const rejectMutation = useMutation({
    mutationFn: async ({ id, note }: { id: string; note: string }) => {
      const res = await fetch(`/api/admin/profile-requests/${id}/reject`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adminNote: note })
      });
      if (!res.ok) throw new Error('Failed to reject request');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-profile-requests'] });
      toast({ title: "Request Rejected", description: "The change request has been denied." });
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Requests</p>
          <p className="text-3xl font-black text-gray-900">{data?.stats.total || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-amber-50 rounded-2xl">
          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Pending Review</p>
          <p className="text-3xl font-black text-amber-700">{data?.stats.pending || 0}</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader>
          <CardTitle className="text-xl font-black flex items-center gap-2">
            <AlertCircle className="w-6 h-6 text-amber-600" /> Profile Change Requests
          </CardTitle>
          <p className="text-xs text-gray-400 font-medium">Review contact information change requests from hosts and drivers</p>
        </CardHeader>
        <CardContent>
          <div className="space-y-3">
            {(!data?.requests || data.requests.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <AlertCircle className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Pending Requests</p>
                <p className="text-sm">Profile change requests will appear here</p>
              </div>
            ) : (
              data.requests.map((request) => (
                <div key={request.id} className="p-4 rounded-2xl border border-gray-100">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        request.userType === 'host' ? 'bg-blue-100 text-blue-600' : 'bg-[#ff7e29]/10 text-[#ff7e29]'
                      }`}>
                        {request.userType === 'host' ? <UserCheck className="w-5 h-5" /> : <Car className="w-5 h-5" />}
                      </div>
                      <div>
                        <p className="font-bold text-gray-900 capitalize">{request.userType} - {request.fieldName} Change</p>
                        <p className="text-xs text-gray-500">User: {request.userId.slice(0, 12)}...</p>
                      </div>
                    </div>
                    <Badge className={
                      request.status === 'pending' ? 'bg-yellow-100 text-yellow-800' : 
                      request.status === 'approved' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
                    }>
                      {request.status}
                    </Badge>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4 mb-4">
                    <div className="p-3 bg-gray-50 rounded-xl">
                      <p className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-1">Old Value</p>
                      <p className="font-medium text-gray-700">{request.oldValue || '(not set)'}</p>
                    </div>
                    <div className="p-3 bg-blue-50 rounded-xl">
                      <p className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-1">New Value</p>
                      <p className="font-medium text-blue-700">{request.newValue}</p>
                    </div>
                  </div>

                  {request.status === 'pending' && (
                    <div className="flex items-center gap-3">
                      <Button 
                        size="sm" 
                        className="rounded-xl bg-green-600 hover:bg-green-700 flex-1"
                        onClick={() => approveMutation.mutate(request.id)}
                      >
                        <Check className="w-4 h-4 mr-2" /> Approve Change
                      </Button>
                      <Button 
                        variant="outline"
                        size="sm" 
                        className="rounded-xl text-red-500 border-red-200 hover:bg-red-50 flex-1"
                        onClick={() => rejectMutation.mutate({ id: request.id, note: 'Request denied by admin' })}
                      >
                        <X className="w-4 h-4 mr-2" /> Reject
                      </Button>
                    </div>
                  )}

                  {request.adminNote && (
                    <div className="mt-3 p-3 bg-red-50 rounded-xl">
                      <p className="text-xs font-bold text-red-600">Admin Note: {request.adminNote}</p>
                    </div>
                  )}
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface PendingExperience {
  id: string;
  hostId: string;
  title: string;
  description: string;
  location: string;
  priceUsd: number;
  duration: string | null;
  thumbnailUrl: string | null;
  status: string;
  createdAt: string;
}

function ExperienceApprovalsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [showAddExperience, setShowAddExperience] = useState(false);

  const { data: pendingExperiences = [], isLoading } = useQuery<PendingExperience[]>({
    queryKey: ['admin-pending-experiences'],
    queryFn: async () => {
      const res = await fetch('/api/admin/experiences/pending');
      if (!res.ok) throw new Error('Failed to fetch pending experiences');
      return res.json();
    }
  });

  const approveMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/experiences/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'approved' })
      });
      if (!res.ok) throw new Error('Failed to approve experience');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pending-experiences'] });
      toast({ title: "Experience Approved", description: "The experience is now live on the platform." });
    }
  });

  const rejectMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/experiences/${id}/verify`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: 'rejected' })
      });
      if (!res.ok) throw new Error('Failed to reject experience');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pending-experiences'] });
      toast({ title: "Experience Rejected", description: "The experience has been rejected." });
    }
  });

  const addExperienceMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/experiences', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, status: 'approved', verified: true })
      });
      if (!res.ok) throw new Error('Failed to add experience');
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['admin-pending-experiences'] });
      setShowAddExperience(false);
      toast({ title: "Experience Added", description: "The experience is now live on the platform." });
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-black text-gray-900">Experience Approvals</h2>
          <p className="text-sm text-gray-500">Review and approve host-submitted experiences</p>
        </div>
        <div className="flex items-center gap-3">
          <Badge className="bg-amber-100 text-amber-800 border-none font-bold">
            {pendingExperiences.length} Pending
          </Badge>
          <Dialog open={showAddExperience} onOpenChange={setShowAddExperience}>
            <DialogTrigger asChild>
              <Button className="bg-[#ff7e29] hover:bg-[#ff7e29]/90 rounded-xl font-bold" data-testid="button-add-experience">
                <Plus className="w-4 h-4 mr-2" /> Add Experience
              </Button>
            </DialogTrigger>
            <DialogContent className="max-w-2xl">
              <DialogHeader>
                <DialogTitle>Add New Experience</DialogTitle>
                <DialogDescription>Create a new experience that will be immediately live on the platform.</DialogDescription>
              </DialogHeader>
              <form onSubmit={(e) => {
                e.preventDefault();
                const formData = new FormData(e.currentTarget);
                addExperienceMutation.mutate({
                  title: formData.get('title'),
                  location: formData.get('location'),
                  priceUsd: parseInt(formData.get('priceUsd') as string),
                  duration: formData.get('duration'),
                  description: formData.get('description'),
                  thumbnailUrl: formData.get('thumbnailUrl'),
                  hostId: 'admin'
                });
              }} className="space-y-4 py-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Title</Label>
                    <Input name="title" placeholder="e.g. Maasai Mara Walking Safari" required data-testid="input-title" />
                  </div>
                  <div className="space-y-2">
                    <Label>Location</Label>
                    <Input name="location" placeholder="e.g. Narok, Kenya" required data-testid="input-location" />
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <Label>Price (KES)</Label>
                    <Input name="priceUsd" type="number" placeholder="5000" required data-testid="input-price" />
                  </div>
                  <div className="space-y-2">
                    <Label>Duration</Label>
                    <Input name="duration" placeholder="e.g. 4 hours" required data-testid="input-duration" />
                  </div>
                </div>
                <div className="space-y-2">
                  <Label>Description</Label>
                  <Textarea name="description" placeholder="Describe what guests will experience..." className="h-24" required data-testid="input-description" />
                </div>
                <div className="space-y-2">
                  <Label>Thumbnail Image URL</Label>
                  <Input name="thumbnailUrl" placeholder="https://..." data-testid="input-thumbnail" />
                </div>
                <Button type="submit" className="w-full bg-[#ff7e29] h-12 rounded-xl" disabled={addExperienceMutation.isPending} data-testid="button-submit-experience">
                  {addExperienceMutation.isPending && <Loader2 className="w-4 h-4 mr-2 animate-spin" />}
                  Add Experience
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <Card className="p-5 border-none shadow-sm bg-amber-50 rounded-2xl">
          <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest">Pending Review</p>
          <p className="text-3xl font-black text-amber-700">{pendingExperiences.length}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Action Required</p>
          <p className="text-sm text-gray-600 mt-2">Review host-submitted physical experiences before they go live</p>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-2xl bg-white">
        <CardHeader>
          <CardTitle className="text-lg font-black flex items-center gap-2">
            <Star className="w-6 h-6 text-amber-500" /> Pending Experience Submissions
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {pendingExperiences.length === 0 ? (
              <div className="py-12 text-center text-gray-500">
                <CheckCircle2 className="w-12 h-12 mx-auto mb-4 text-green-300" />
                <p className="font-bold">All Caught Up!</p>
                <p className="text-sm">No pending experience submissions to review</p>
              </div>
            ) : (
              pendingExperiences.map((exp) => (
                <div key={exp.id} className="p-4 rounded-2xl border border-gray-100 hover:border-gray-200 transition-all">
                  <div className="flex flex-col md:flex-row gap-4">
                    <div 
                      className="w-full md:w-40 h-24 rounded-xl bg-gray-100 bg-cover bg-center shrink-0"
                      style={{ backgroundImage: exp.thumbnailUrl ? `url(${exp.thumbnailUrl})` : undefined }}
                    />
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <div>
                          <h3 className="font-bold text-gray-900">{exp.title}</h3>
                          <p className="text-sm text-gray-500 flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {exp.location}
                          </p>
                        </div>
                        <Badge className="bg-yellow-100 text-yellow-800 border-none">Pending</Badge>
                      </div>
                      <p className="text-sm text-gray-600 line-clamp-2 mb-3">{exp.description}</p>
                      <div className="flex flex-wrap items-center gap-4 text-sm">
                        <span className="font-bold text-[#ff7e29]">KES {exp.priceUsd?.toLocaleString()}</span>
                        {exp.duration && <span className="text-gray-400">{exp.duration}</span>}
                        <span className="text-xs text-gray-400">Host: {exp.hostId.slice(0, 10)}...</span>
                      </div>
                    </div>
                    <div className="flex md:flex-col gap-2 shrink-0">
                      <Button 
                        size="sm" 
                        className="rounded-xl bg-green-600 hover:bg-green-700 flex-1 md:flex-none"
                        onClick={() => approveMutation.mutate(exp.id)}
                        disabled={approveMutation.isPending}
                        data-testid={`button-approve-${exp.id}`}
                      >
                        <Check className="w-4 h-4 mr-1" /> Approve
                      </Button>
                      <Button 
                        variant="outline"
                        size="sm" 
                        className="rounded-xl text-red-500 border-red-200 hover:bg-red-50 flex-1 md:flex-none"
                        onClick={() => rejectMutation.mutate(exp.id)}
                        disabled={rejectMutation.isPending}
                        data-testid={`button-reject-${exp.id}`}
                      >
                        <X className="w-4 h-4 mr-1" /> Reject
                      </Button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

interface SystemApiKey {
  id: string;
  keyName: string;
  keyValue: string | null;
  description: string | null;
  category: string;
  isRequired: boolean;
  isConfigured: boolean;
  lastUpdated: string;
}

function ApiManagementTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [editingKey, setEditingKey] = useState<SystemApiKey | null>(null);
  const [newKeyValue, setNewKeyValue] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);
  const [newKey, setNewKey] = useState({ keyName: '', description: '', category: 'general', isRequired: false });

  const { data: apiKeys, isLoading } = useQuery<SystemApiKey[]>({
    queryKey: ['admin-api-keys'],
    queryFn: async () => {
      const res = await fetch('/api/admin/api-keys');
      if (!res.ok) throw new Error('Failed to fetch API keys');
      return res.json();
    }
  });

  const seedDefaultsMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/admin/api-keys/seed-defaults', { method: 'POST' });
      if (!res.ok) throw new Error('Failed to seed defaults');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Default Keys Created", description: "Default API key entries have been added" });
      queryClient.invalidateQueries({ queryKey: ['admin-api-keys'] });
    }
  });

  const updateKeyMutation = useMutation({
    mutationFn: async (data: any) => {
      const res = await fetch('/api/admin/api-keys', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      if (!res.ok) throw new Error('Failed to update key');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "API Key Updated", description: "The API key has been saved" });
      queryClient.invalidateQueries({ queryKey: ['admin-api-keys'] });
      setEditingKey(null);
      setNewKeyValue('');
      setShowAddForm(false);
      setNewKey({ keyName: '', description: '', category: 'general', isRequired: false });
    }
  });

  const deleteKeyMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/api-keys/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete key');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "API Key Deleted" });
      queryClient.invalidateQueries({ queryKey: ['admin-api-keys'] });
    }
  });

  if (isLoading) {
    return (
      <div className="flex items-center justify-center py-20">
        <Loader2 className="w-8 h-8 animate-spin text-[#ff7e29]" />
      </div>
    );
  }

  const categories = ['twilio', 'mpesa', 'google', 'email', 'general'];
  const groupedKeys = categories.reduce((acc, cat) => {
    acc[cat] = (apiKeys || []).filter(k => k.category === cat);
    return acc;
  }, {} as Record<string, SystemApiKey[]>);

  const configuredCount = (apiKeys || []).filter(k => k.isConfigured).length;
  const requiredCount = (apiKeys || []).filter(k => k.isRequired).length;
  const requiredConfigured = (apiKeys || []).filter(k => k.isRequired && k.isConfigured).length;

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Keys</p>
          <p className="text-3xl font-black text-gray-900">{apiKeys?.length || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Configured</p>
          <p className="text-3xl font-black text-green-700">{configuredCount}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-red-50 rounded-2xl">
          <p className="text-[10px] font-black text-red-600 uppercase tracking-widest">Required Missing</p>
          <p className="text-3xl font-black text-red-700">{requiredCount - requiredConfigured}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-blue-50 rounded-2xl">
          <p className="text-[10px] font-black text-blue-600 uppercase tracking-widest">Categories</p>
          <p className="text-3xl font-black text-blue-700">{categories.filter(c => groupedKeys[c]?.length > 0).length}</p>
        </Card>
      </div>

      <div className="flex gap-3">
        {(!apiKeys || apiKeys.length === 0) && (
          <Button 
            onClick={() => seedDefaultsMutation.mutate()}
            disabled={seedDefaultsMutation.isPending}
            className="bg-[#ff7e29]"
            data-testid="button-seed-api-keys"
          >
            {seedDefaultsMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
            Initialize Default API Keys
          </Button>
        )}
        <Button 
          variant="outline"
          onClick={() => setShowAddForm(true)}
          data-testid="button-add-api-key"
        >
          <Plus className="w-4 h-4 mr-2" /> Add Custom Key
        </Button>
      </div>

      {showAddForm && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white p-6">
          <h3 className="font-bold text-lg mb-4">Add New API Key</h3>
          <div className="grid md:grid-cols-4 gap-4">
            <Input 
              placeholder="Key Name (e.g., MY_API_KEY)"
              value={newKey.keyName}
              onChange={(e) => setNewKey(prev => ({ ...prev, keyName: e.target.value.toUpperCase().replace(/\s/g, '_') }))}
              data-testid="input-new-key-name"
            />
            <Input 
              placeholder="Description"
              value={newKey.description}
              onChange={(e) => setNewKey(prev => ({ ...prev, description: e.target.value }))}
              data-testid="input-new-key-description"
            />
            <select 
              className="px-3 py-2 border rounded-xl"
              value={newKey.category}
              onChange={(e) => setNewKey(prev => ({ ...prev, category: e.target.value }))}
              data-testid="select-new-key-category"
            >
              {categories.map(c => (
                <option key={c} value={c}>{c.toUpperCase()}</option>
              ))}
            </select>
            <div className="flex gap-2">
              <Button 
                onClick={() => updateKeyMutation.mutate(newKey)}
                disabled={!newKey.keyName || updateKeyMutation.isPending}
                className="bg-[#ff7e29] flex-1"
                data-testid="button-save-new-key"
              >
                Save
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>Cancel</Button>
            </div>
          </div>
        </Card>
      )}

      {categories.map(category => (
        groupedKeys[category]?.length > 0 && (
          <Card key={category} className="border-none shadow-sm rounded-[2rem] bg-white">
            <CardHeader>
              <CardTitle className="text-lg font-black flex items-center gap-2 capitalize">
                <Key className="w-5 h-5 text-[#ff7e29]" /> {category} APIs
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {groupedKeys[category].map(key => (
                  <div key={key.id} className="flex items-center justify-between p-4 rounded-xl bg-gray-50 border border-gray-100">
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <p className="font-bold text-gray-900 font-mono text-sm">{key.keyName}</p>
                        {key.isRequired && <Badge className="bg-red-100 text-red-700 text-[10px]">Required</Badge>}
                        <Badge className={key.isConfigured ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'}>
                          {key.isConfigured ? 'Configured' : 'Not Set'}
                        </Badge>
                      </div>
                      <p className="text-xs text-gray-500 mt-1">{key.description}</p>
                      {key.isConfigured && <p className="text-xs font-mono text-gray-400 mt-1">{key.keyValue}</p>}
                    </div>
                    <div className="flex gap-2">
                      {editingKey?.id === key.id ? (
                        <>
                          <Input 
                            type="password"
                            placeholder="Enter new value"
                            value={newKeyValue}
                            onChange={(e) => setNewKeyValue(e.target.value)}
                            className="w-48"
                            data-testid={`input-key-value-${key.id}`}
                          />
                          <Button 
                            size="sm"
                            onClick={() => updateKeyMutation.mutate({ ...key, keyValue: newKeyValue })}
                            disabled={updateKeyMutation.isPending}
                            className="bg-green-600"
                            data-testid={`button-save-key-${key.id}`}
                          >
                            <Check className="w-4 h-4" />
                          </Button>
                          <Button size="sm" variant="outline" onClick={() => { setEditingKey(null); setNewKeyValue(''); }}>
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      ) : (
                        <>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => setEditingKey(key)}
                            data-testid={`button-edit-key-${key.id}`}
                          >
                            {key.isConfigured ? 'Update' : 'Set Value'}
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            className="text-red-500"
                            onClick={() => deleteKeyMutation.mutate(key.id)}
                            data-testid={`button-delete-key-${key.id}`}
                          >
                            <X className="w-4 h-4" />
                          </Button>
                        </>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        )
      ))}

      {(!apiKeys || apiKeys.length === 0) && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white p-12 text-center">
          <Key className="w-16 h-16 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No API Keys Configured</h3>
          <p className="text-gray-500 mb-4">Click "Initialize Default API Keys" to set up the required integrations</p>
        </Card>
      )}
    </div>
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
  hostId: string;
  tierId: string;
  listingType: string;
  listingId: string | null;
  status: string;
  startDate: string | null;
  endDate: string | null;
  amountPaid: number;
  paymentMethod: string | null;
  createdAt: string;
  tier?: PlacementTier;
}

function PaidPlacementsTab() {
  const { toast } = useToast();
  const queryClient = useQueryClient();
  const [selectedTab, setSelectedTab] = useState<'tiers' | 'purchases'>('tiers');
  const [editingTier, setEditingTier] = useState<PlacementTier | null>(null);
  const [showAddTier, setShowAddTier] = useState(false);

  const { data: tiers, isLoading: tiersLoading } = useQuery<PlacementTier[]>({
    queryKey: ['admin-placement-tiers'],
    queryFn: async () => {
      const res = await fetch('/api/admin/placement-tiers');
      if (!res.ok) throw new Error('Failed to fetch tiers');
      return res.json();
    }
  });

  const { data: purchasesData, isLoading: purchasesLoading } = useQuery<{ purchases: PlacementPurchase[], stats: any }>({
    queryKey: ['admin-placement-purchases'],
    queryFn: async () => {
      const res = await fetch('/api/admin/placement-purchases');
      if (!res.ok) throw new Error('Failed to fetch purchases');
      return res.json();
    }
  });

  const seedDefaultsMutation = useMutation({
    mutationFn: async () => {
      const res = await fetch('/api/admin/placement-tiers/seed-defaults', { method: 'POST' });
      if (!res.ok) throw new Error('Failed to seed defaults');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Default Tiers Created", description: "Bronze, Gold, and Diamond tiers have been added" });
      queryClient.invalidateQueries({ queryKey: ['admin-placement-tiers'] });
    }
  });

  const saveTierMutation = useMutation({
    mutationFn: async (tier: any) => {
      const res = await fetch('/api/admin/placement-tiers', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(tier)
      });
      if (!res.ok) throw new Error('Failed to save tier');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Tier Saved" });
      queryClient.invalidateQueries({ queryKey: ['admin-placement-tiers'] });
      setEditingTier(null);
      setShowAddTier(false);
    }
  });

  const deleteTierMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/admin/placement-tiers/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete tier');
      return res.json();
    },
    onSuccess: () => {
      toast({ title: "Tier Deleted" });
      queryClient.invalidateQueries({ queryKey: ['admin-placement-tiers'] });
    }
  });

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

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-5 border-none shadow-sm bg-white rounded-2xl">
          <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest">Total Tiers</p>
          <p className="text-3xl font-black text-gray-900">{tiers?.length || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-green-50 rounded-2xl">
          <p className="text-[10px] font-black text-green-600 uppercase tracking-widest">Active Placements</p>
          <p className="text-3xl font-black text-green-700">{purchasesData?.stats?.activePurchases || 0}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-[#ff7e29]/10 rounded-2xl">
          <p className="text-[10px] font-black text-[#ff7e29] uppercase tracking-widest">Total Revenue</p>
          <p className="text-3xl font-black text-[#ff7e29]">${((purchasesData?.stats?.totalRevenue || 0) / 100).toFixed(2)}</p>
        </Card>
        <Card className="p-5 border-none shadow-sm bg-yellow-50 rounded-2xl">
          <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">Pending</p>
          <p className="text-3xl font-black text-yellow-700">{purchasesData?.stats?.pendingPurchases || 0}</p>
        </Card>
      </div>

      <div className="flex gap-2">
        <Button
          variant={selectedTab === 'tiers' ? 'default' : 'outline'}
          className={selectedTab === 'tiers' ? 'bg-[#ff7e29]' : ''}
          onClick={() => setSelectedTab('tiers')}
          data-testid="button-placements-tiers-tab"
        >
          <Gem className="w-4 h-4 mr-2" /> Placement Tiers
        </Button>
        <Button
          variant={selectedTab === 'purchases' ? 'default' : 'outline'}
          className={selectedTab === 'purchases' ? 'bg-[#ff7e29]' : ''}
          onClick={() => setSelectedTab('purchases')}
          data-testid="button-placements-purchases-tab"
        >
          <CreditCard className="w-4 h-4 mr-2" /> Purchases
        </Button>
      </div>

      {selectedTab === 'tiers' && (
        <>
          <div className="flex gap-3">
            {(!tiers || tiers.length === 0) && (
              <Button 
                onClick={() => seedDefaultsMutation.mutate()}
                disabled={seedDefaultsMutation.isPending}
                className="bg-[#ff7e29]"
                data-testid="button-seed-tiers"
              >
                {seedDefaultsMutation.isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : <Plus className="w-4 h-4 mr-2" />}
                Initialize Default Tiers
              </Button>
            )}
            <Button variant="outline" onClick={() => setShowAddTier(true)} data-testid="button-add-tier">
              <Plus className="w-4 h-4 mr-2" /> Add Custom Tier
            </Button>
          </div>

          {(showAddTier || editingTier) && (
            <TierEditForm 
              tier={editingTier}
              onSave={(tier) => saveTierMutation.mutate(tier)}
              onCancel={() => { setEditingTier(null); setShowAddTier(false); }}
              isPending={saveTierMutation.isPending}
            />
          )}

          <div className="grid md:grid-cols-3 gap-6">
            {(tiers || []).map(tier => (
              <Card key={tier.id} className="border-none shadow-lg rounded-[2rem] overflow-hidden">
                <div className={`h-24 bg-gradient-to-r ${tierColors[tier.name] || 'from-gray-400 to-gray-600'} flex items-center justify-center`}>
                  <Gem className="w-12 h-12 text-white drop-shadow-lg" />
                </div>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-black text-gray-900">{tier.displayName}</h3>
                      <p className="text-sm text-gray-500">Priority: {tier.priority}</p>
                    </div>
                    <Badge className={tier.isActive ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-600'}>
                      {tier.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                  </div>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-500">Monthly</span>
                      <span className="font-bold text-[#ff7e29]">${(tier.priceMonthly / 100).toFixed(2)}</span>
                    </div>
                    {tier.priceWeekly && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Weekly</span>
                        <span className="font-bold">${(tier.priceWeekly / 100).toFixed(2)}</span>
                      </div>
                    )}
                    {tier.priceDaily && (
                      <div className="flex justify-between">
                        <span className="text-sm text-gray-500">Daily</span>
                        <span className="font-bold">${(tier.priceDaily / 100).toFixed(2)}</span>
                      </div>
                    )}
                  </div>

                  <div className="mb-4">
                    <p className="text-xs font-bold text-gray-400 uppercase mb-2">Features</p>
                    <ul className="space-y-1">
                      {(tier.features || []).map((f, i) => (
                        <li key={i} className="text-sm text-gray-600 flex items-center gap-2">
                          <Check className="w-4 h-4 text-green-500" /> {f}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex gap-2">
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="flex-1"
                      onClick={() => setEditingTier(tier)}
                      data-testid={`button-edit-tier-${tier.id}`}
                    >
                      Edit
                    </Button>
                    <Button 
                      size="sm" 
                      variant="outline" 
                      className="text-red-500"
                      onClick={() => deleteTierMutation.mutate(tier.id)}
                      data-testid={`button-delete-tier-${tier.id}`}
                    >
                      <X className="w-4 h-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {(!tiers || tiers.length === 0) && !showAddTier && (
            <Card className="border-none shadow-sm rounded-[2rem] bg-white p-12 text-center">
              <Gem className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <h3 className="text-xl font-bold text-gray-900 mb-2">No Placement Tiers</h3>
              <p className="text-gray-500 mb-4">Click "Initialize Default Tiers" to create Bronze, Gold, and Diamond tiers</p>
            </Card>
          )}
        </>
      )}

      {selectedTab === 'purchases' && (
        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader>
            <CardTitle className="text-xl font-black">Placement Purchases</CardTitle>
            <p className="text-xs text-gray-400 font-medium">All host placement purchases</p>
          </CardHeader>
          <CardContent>
            {(!purchasesData?.purchases || purchasesData.purchases.length === 0) ? (
              <div className="py-12 text-center text-gray-500">
                <CreditCard className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                <p className="font-bold">No Purchases Yet</p>
                <p className="text-sm">Host placement purchases will appear here</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-gray-100 bg-gray-50/50">
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Host</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Tier</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Type</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Status</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Amount</th>
                      <th className="px-4 py-3 text-left text-xs font-black text-gray-400 uppercase">Expires</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-50">
                    {purchasesData.purchases.map((purchase) => (
                      <tr key={purchase.id} className="hover:bg-gray-50">
                        <td className="px-4 py-3 font-medium text-sm">{purchase.hostId.slice(0, 8)}...</td>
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
            )}
          </CardContent>
        </Card>
      )}
    </div>
  );
}

function TierEditForm({ tier, onSave, onCancel, isPending }: { 
  tier: PlacementTier | null; 
  onSave: (tier: any) => void; 
  onCancel: () => void;
  isPending: boolean;
}) {
  const [formData, setFormData] = useState({
    id: tier?.id || '',
    name: tier?.name || '',
    displayName: tier?.displayName || '',
    priceMonthly: tier?.priceMonthly || 0,
    priceWeekly: tier?.priceWeekly || 0,
    priceDaily: tier?.priceDaily || 0,
    priority: tier?.priority || 1,
    maxListings: tier?.maxListings || 1,
    features: tier?.features?.join('\n') || '',
    badgeColor: tier?.badgeColor || '#FFD700',
    isActive: tier?.isActive ?? true
  });

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white p-6">
      <h3 className="font-bold text-lg mb-4">{tier ? 'Edit Tier' : 'Add New Tier'}</h3>
      <div className="grid md:grid-cols-3 gap-4">
        <div>
          <Label className="text-xs font-bold text-gray-500">Internal Name</Label>
          <Input 
            value={formData.name}
            onChange={(e) => setFormData(prev => ({ ...prev, name: e.target.value.toLowerCase() }))}
            placeholder="e.g., diamond"
            data-testid="input-tier-name"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Display Name</Label>
          <Input 
            value={formData.displayName}
            onChange={(e) => setFormData(prev => ({ ...prev, displayName: e.target.value }))}
            placeholder="e.g., Diamond Placement"
            data-testid="input-tier-display-name"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Priority</Label>
          <Input 
            type="number"
            value={formData.priority}
            onChange={(e) => setFormData(prev => ({ ...prev, priority: parseInt(e.target.value) || 1 }))}
            data-testid="input-tier-priority"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Monthly Price (cents)</Label>
          <Input 
            type="number"
            value={formData.priceMonthly}
            onChange={(e) => setFormData(prev => ({ ...prev, priceMonthly: parseInt(e.target.value) || 0 }))}
            data-testid="input-tier-price-monthly"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Weekly Price (cents)</Label>
          <Input 
            type="number"
            value={formData.priceWeekly}
            onChange={(e) => setFormData(prev => ({ ...prev, priceWeekly: parseInt(e.target.value) || 0 }))}
            data-testid="input-tier-price-weekly"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Daily Price (cents)</Label>
          <Input 
            type="number"
            value={formData.priceDaily}
            onChange={(e) => setFormData(prev => ({ ...prev, priceDaily: parseInt(e.target.value) || 0 }))}
            data-testid="input-tier-price-daily"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Badge Color</Label>
          <Input 
            type="color"
            value={formData.badgeColor}
            onChange={(e) => setFormData(prev => ({ ...prev, badgeColor: e.target.value }))}
            className="h-10"
            data-testid="input-tier-badge-color"
          />
        </div>
        <div>
          <Label className="text-xs font-bold text-gray-500">Max Listings</Label>
          <Input 
            type="number"
            value={formData.maxListings}
            onChange={(e) => setFormData(prev => ({ ...prev, maxListings: parseInt(e.target.value) || 1 }))}
            data-testid="input-tier-max-listings"
          />
        </div>
        <div className="flex items-end gap-2">
          <label className="flex items-center gap-2">
            <input 
              type="checkbox" 
              checked={formData.isActive}
              onChange={(e) => setFormData(prev => ({ ...prev, isActive: e.target.checked }))}
              data-testid="checkbox-tier-active"
            />
            <span className="text-sm font-medium">Active</span>
          </label>
        </div>
        <div className="md:col-span-3">
          <Label className="text-xs font-bold text-gray-500">Features (one per line)</Label>
          <Textarea 
            value={formData.features}
            onChange={(e) => setFormData(prev => ({ ...prev, features: e.target.value }))}
            placeholder="Priority visibility\nGold badge\nFeatured in category"
            rows={4}
            data-testid="textarea-tier-features"
          />
        </div>
      </div>
      <div className="flex gap-2 mt-4">
        <Button 
          onClick={() => onSave({
            ...formData,
            features: formData.features.split('\n').filter(f => f.trim())
          })}
          disabled={!formData.name || !formData.displayName || isPending}
          className="bg-[#ff7e29]"
          data-testid="button-save-tier"
        >
          {isPending ? <Loader2 className="w-4 h-4 animate-spin mr-2" /> : null}
          Save Tier
        </Button>
        <Button variant="outline" onClick={onCancel}>Cancel</Button>
      </div>
    </Card>
  );
}
