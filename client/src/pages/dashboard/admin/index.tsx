"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { useToast } from "@/hooks/use-toast"
import { useLocation } from "wouter"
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
  Send
} from "lucide-react"
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip as RechartsTooltip } from 'recharts';

import { Link } from "wouter"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const { toast } = useToast()
  const [, setLocation] = useLocation()

  const handleSystemRefresh = () => {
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
    { label: "Active Live Streams", value: "12", change: "+3 this hour", icon: Radio, color: "text-red-500" },
    { label: "Total Users", value: "8,542", change: "+124 this week", icon: Users, color: "text-blue-500" },
    { label: "Active Transfers", value: "23", change: "Across 4 cities", icon: Car, color: "text-[#ff7e29]" },
    { label: "Disputes Pending", value: "4", change: "2 urgent", icon: Gavel, color: "text-red-600" },
  ]

  const revenueData = [
    { name: 'Safaris', value: 45, color: '#ff7e29' },
    { name: 'Transfers', value: 30, color: '#3b82f6' },
    { name: 'Experiences', value: 25, color: '#10b981' },
  ];

  const menuItems = [
    { group: "Operations", items: [
      { icon: LayoutDashboard, label: "Overview", value: "overview" },
      { icon: Radio, label: "Live Monitoring", value: "streams" },
      { icon: Car, label: "Transfers Management", value: "transfers", link: "/admin/transfers-cms" },
      { icon: ShieldCheck, label: "Fleet & Verification", value: "fleet", link: "/admin/fleet" },
      { icon: DollarSign, label: "Commissions", value: "commissions", link: "/admin/commissions" },
    ]},
    { group: "Marketplace", items: [
      { icon: Map, label: "Safari CMS", value: "safaris", link: "/admin/safari-cms" },
      { icon: Globe, label: "Experiences CMS", value: "experiences", link: "/admin/experiences-cms" },
    ]},
    { group: "Users & Safety", items: [
      { icon: Users, label: "Directory", value: "users" },
      { icon: UserCheck, label: "Verifications", value: "verifications" },
      { icon: Flag, label: "Moderation", value: "moderation" },
      { icon: Gavel, label: "Disputes", value: "disputes" },
    ]},
    { group: "Financials", items: [
      { icon: DollarSign, label: "Payments", value: "payments" },
      { icon: TrendingUp, label: "Analytics", value: "analytics" },
    ]},
    { group: "System", items: [
      { icon: Settings, label: "Config", value: "settings" },
      { icon: Database, label: "System Health", value: "health" },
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
                          className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl transition-all ${
                            activeTab === item.value 
                              ? "bg-[#ff7e29]/10 text-[#ff7e29] font-bold" 
                              : "text-gray-500 hover:bg-gray-50 hover:text-gray-900"
                          }`}
                        >
                          <item.icon className={`w-4 h-4 ${activeTab === item.value ? "text-[#ff7e29]" : "text-gray-400"}`} />
                          <span className="text-sm">{item.label}</span>
                        </button>
                      )
                    ))}
                  </div>
                ))}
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
                  {activeTab === "overview" && <OverviewTab stats={stats} revenueData={revenueData} />}
                  {activeTab === "streams" && <LiveMonitoringTab />}
                  {activeTab === "users" && <UserManagementTab />}
                  {activeTab === "transfers" && <TransfersTab />}
                  {activeTab === "safaris" && <SafariCMSTab />}
                  {activeTab === "verifications" && <VerificationsTab />}
                  {activeTab === "moderation" && <ModerationTab />}
                  {activeTab === "disputes" && <DisputeResolutionTab />}
                  {activeTab === "payments" && <PaymentsTab />}
                  {activeTab === "settings" && <SettingsTab />}
                  {activeTab === "health" && <SystemHealthTab />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

function OverviewTab({ stats, revenueData }: { stats: any[], revenueData: any[] }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50 font-bold">{stat.change}</Badge>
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
                  <RechartsTooltip />
                </PieChart>
              </ResponsiveContainer>
              <div className="absolute flex flex-col items-center pointer-events-none">
                <p className="text-sm font-bold text-gray-400 uppercase tracking-widest">Total</p>
                <p className="text-3xl font-black text-gray-900">$45.2k</p>
              </div>
            </div>
            <div className="flex justify-center gap-12 mt-4">
              {revenueData.map((item, i) => (
                <div key={i} className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }} />
                  <span className="text-xs font-black text-gray-600 uppercase tracking-widest">{item.name} ({item.value}%)</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card className="border-none shadow-sm rounded-[2rem] bg-white">
          <CardHeader><CardTitle className="text-xl font-black">System Status</CardTitle></CardHeader>
          <CardContent className="space-y-6">
            <div className="flex items-center justify-between p-4 bg-green-50 rounded-2xl border border-green-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-green-200 rounded-xl flex items-center justify-center text-green-700"><Monitor className="w-5 h-5" /></div>
                <div><p className="font-bold text-green-900 text-sm">Main Server</p><p className="text-[10px] text-green-700">99.9% Uptime</p></div>
              </div>
              <Badge className="bg-green-600">Stable</Badge>
            </div>
            <div className="flex items-center justify-between p-4 bg-blue-50 rounded-2xl border border-blue-100">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-200 rounded-xl flex items-center justify-center text-blue-700"><Database className="w-5 h-5" /></div>
                <div><p className="font-bold text-blue-900 text-sm">API Gateway</p><p className="text-[10px] text-blue-700">14 Active Nodes</p></div>
              </div>
              <Badge className="bg-blue-600">Active</Badge>
            </div>
            <div className="pt-4 border-t border-gray-100">
              <p className="text-[10px] font-black uppercase text-gray-400 tracking-widest mb-4">Pending Tasks</p>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-gray-600">Driver Verifications</span>
                  <span className="font-black text-[#ff7e29]">12 Pending</span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-medium text-gray-600">Support Tickets</span>
                  <span className="font-black text-red-500">4 Unresolved</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card className="border-none shadow-sm rounded-[2rem] bg-white mt-8">
        <CardHeader className="flex flex-row items-center justify-between">
          <div>
            <CardTitle className="text-xl font-black">Driver Status</CardTitle>
            <p className="text-xs text-gray-400 font-medium">Real-time driver availability</p>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-green-500 animate-pulse" />
              <span className="text-xs font-bold text-gray-600">12 Online</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-gray-300" />
              <span className="text-xs font-bold text-gray-600">8 Offline</span>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { name: "Mike Ochieng", vehicle: "KCJ 123A", status: "online", city: "Nairobi", lastSeen: "Now", trips: 3 },
              { name: "David Wanjiru", vehicle: "KDL 456B", status: "online", city: "Nairobi", lastSeen: "Now", trips: 2 },
              { name: "Sarah Kamau", vehicle: "KBZ 321D", status: "online", city: "Mombasa", lastSeen: "Now", trips: 1 },
              { name: "Peter Mwangi", vehicle: "KCN 555E", status: "online", city: "Nairobi", lastSeen: "Now", trips: 4 },
              { name: "Grace Njeri", vehicle: "KDX 777F", status: "offline", city: "Kisumu", lastSeen: "2h ago", trips: 0 },
              { name: "James Oduor", vehicle: "KCM 888G", status: "offline", city: "Nakuru", lastSeen: "30m ago", trips: 0 }
            ].map((driver, i) => (
              <div key={i} className={`p-4 rounded-2xl border ${driver.status === 'online' ? 'bg-green-50/50 border-green-100' : 'bg-gray-50 border-gray-100'}`}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-sm ${driver.status === 'online' ? 'bg-green-200 text-green-700' : 'bg-gray-200 text-gray-500'}`}>
                      {driver.name.split(' ').map(n => n[0]).join('')}
                    </div>
                    <div>
                      <p className="font-bold text-gray-900 text-sm">{driver.name}</p>
                      <p className="text-xs text-gray-500">{driver.vehicle}</p>
                    </div>
                  </div>
                  <div className={`w-3 h-3 rounded-full ${driver.status === 'online' ? 'bg-green-500 animate-pulse' : 'bg-gray-300'}`} />
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-gray-500">{driver.city}</span>
                  <span className={`font-bold ${driver.status === 'online' ? 'text-green-600' : 'text-gray-400'}`}>
                    {driver.status === 'online' ? `${driver.trips} trips today` : `Last seen ${driver.lastSeen}`}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function LiveMonitoringTab() {
  const { toast } = useToast()
  const streams = [
    { id: 1, host: "Guide David", title: "Maasai Mara Live Safari", viewers: 452, duration: "45:12", status: "High Quality" },
    { id: 2, host: "Chef Maria", title: "Live Swahili Cooking", viewers: 124, duration: "12:05", status: "High Quality" },
  ]

  const handleWatchStream = (title: string) => {
    toast({ title: "Opening Stream", description: `Loading ${title}...` })
  }

  const handleKillSession = (title: string) => {
    toast({ title: "Session Terminated", description: `${title} has been ended.`, variant: "destructive" })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-black">Live Stream Monitoring</CardTitle>
        <Badge variant="destructive" className="animate-pulse">12 ACTIVE</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {streams.map(s => (
          <div key={s.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-10 bg-black rounded-lg flex items-center justify-center"><Play className="w-4 h-4 text-white" /></div>
              <div>
                <p className="font-bold text-sm">{s.title}</p>
                <p className="text-xs text-gray-500">{s.host} • {s.viewers} viewers • {s.duration}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline" onClick={() => handleWatchStream(s.title)}>Watch Stream</Button>
              <Button size="sm" variant="destructive" onClick={() => handleKillSession(s.title)}>Kill Session</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function UserManagementTab() {
  const { toast } = useToast()
  const [searchQuery, setSearchQuery] = useState("")
  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Client", status: "Active", spend: "$1,240" },
    { id: 2, name: "Driver Mike", email: "mike@jambo.com", role: "Driver", status: "Active", rating: "4.9" },
    { id: 3, name: "Host Sarah", email: "sarah@guide.com", role: "Host", status: "Active", experiences: 8 },
  ]

  const handleManageProfile = (name: string) => {
    toast({ title: "Profile Manager", description: `Opening profile for ${name}...` })
  }

  const handleSearch = () => {
    toast({ title: "Searching", description: `Searching for "${searchQuery}"...` })
  }

  const handleFilters = () => {
    toast({ title: "Filter Options", description: "Opening advanced filter panel..." })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <CardTitle className="text-xl font-black">User Directory</CardTitle>
        <div className="flex gap-2">
          <Input 
            placeholder="Search by name, email, or ID..." 
            className="h-9 w-64 rounded-xl" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
          <Button size="sm" variant="outline" className="rounded-xl" onClick={handleFilters}><Filter className="w-4 h-4 mr-2" /> Filters</Button>
          <Button size="sm" className="rounded-xl" onClick={handleSearch}><Search className="w-4 h-4" /></Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-gray-500 border-b"><th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">User</th><th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Role</th><th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Metrics</th><th className="pb-4 text-left font-black uppercase tracking-widest text-[10px]">Status</th><th className="pb-4 text-right font-black uppercase tracking-widest text-[10px]">Actions</th></tr></thead>
            <tbody className="divide-y">
              {users.map(u => (
                <tr key={u.id} className="group hover:bg-gray-50/50">
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center font-bold text-xs text-gray-500">{u.name[0]}</div>
                      <div><p className="font-bold">{u.name}</p><p className="text-xs text-gray-400">{u.email}</p></div>
                    </div>
                  </td>
                  <td className="py-4"><Badge variant="outline">{u.role}</Badge></td>
                  <td className="py-4 text-xs text-gray-600">
                    {u.role === 'Client' && `Total Spend: ${u.spend}`}
                    {u.role === 'Driver' && `Rating: ${u.rating} ⭐`}
                    {u.role === 'Host' && `${u.experiences} Experiences`}
                  </td>
                  <td className="py-4"><Badge className="bg-green-100 text-green-700 border-green-200">Active</Badge></td>
                  <td className="py-4 text-right"><Button variant="ghost" size="sm" onClick={() => handleManageProfile(u.name)}>Manage Profile</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}

function TransfersTab() {
  const { toast } = useToast()
  const transfers = [
    { id: "T-902", route: "JKIA Airport → Westlands", driver: "Mike K.", status: "In Transit", time: "Arriving in 12m" },
    { id: "T-903", route: "Karen → Airport", driver: "Assigned: David", status: "Scheduled", time: "Pickup: 16:30" },
    { id: "T-904", route: "Nairobi Terminus → Hilton", driver: "None", status: "Unassigned", time: "Pickup: 18:00" },
  ]

  const handleScheduleTransfer = () => {
    toast({ title: "Schedule Transfer", description: "Opening transfer scheduling form..." })
  }

  const handleAutoAssign = () => {
    toast({ title: "Auto-Assign Running", description: "Matching available drivers to unassigned transfers..." })
  }

  const handleTrack = (id: string) => {
    toast({ title: "Tracking Transfer", description: `Opening live tracking for ${id}...` })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-black">Fleet Operations</CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline" className="rounded-xl" onClick={handleScheduleTransfer}>Schedule Transfer</Button>
          <Button size="sm" className="rounded-xl bg-[#ff7e29] font-bold" onClick={handleAutoAssign}>Auto-Assign Engines</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {transfers.map(t => (
          <div key={t.id} className="p-4 border rounded-2xl flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="font-bold text-sm flex items-center gap-2">{t.route} <Badge variant="outline" className="text-[10px]">{t.id}</Badge></p>
              <p className="text-xs text-gray-500 mt-1">{t.time} • Driver: {t.driver}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={t.status === 'Unassigned' ? 'destructive' : 'default'}>{t.status}</Badge>
              <Button size="sm" variant="ghost" onClick={() => handleTrack(t.id)}>Track</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function SafariCMSTab() {
  const { toast } = useToast()
  const [, setLocation] = useLocation()
  
  const handleNewPackage = () => {
    toast({ title: "New Safari Package", description: "Opening package creation form..." })
  }

  const handleEdit = (title: string) => {
    toast({ title: "Edit Package", description: `Opening editor for ${title}...` })
  }

  const handlePreview = (title: string) => {
    toast({ title: "Preview Mode", description: `Loading preview for ${title}...` })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-black">Safari CMS</CardTitle>
        <Button size="sm" className="bg-[#ff7e29] rounded-xl font-bold" onClick={handleNewPackage}><TrendingUp className="w-4 h-4 mr-2" /> New Safari Package</Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Amboseli Elephant Trail", days: 3, price: "$850", status: "Published" },
            { title: "Masai Mara Grand Tour", days: 5, price: "$1,200", status: "Draft" },
          ].map((s, i) => (
            <div key={i} className="p-5 bg-gray-50 rounded-3xl border border-gray-100">
              <div className="flex justify-between items-start mb-3">
                <p className="font-bold text-sm">{s.title}</p>
                <Badge variant={s.status === 'Published' ? 'default' : 'outline'}>{s.status}</Badge>
              </div>
              <p className="text-xs text-gray-400 mb-4">{s.days} Days • From {s.price}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1 rounded-xl font-bold" onClick={() => handleEdit(s.title)}>Edit</Button>
                <Button size="sm" variant="ghost" className="flex-1 rounded-xl font-bold" onClick={() => handlePreview(s.title)}>Preview</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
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
  const { toast } = useToast()

  const handleBanUser = () => {
    toast({ title: "User Banned", description: "User has been banned from the platform.", variant: "destructive" })
  }

  const handleReviewLog = () => {
    toast({ title: "Review Log", description: "Loading chat history for review..." })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader><CardTitle className="text-xl font-black">Safety & Moderation</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-100 rounded-2xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-bold">Flagged Live Chat: Room #88</p>
                <p className="text-xs text-red-700">Keyword Alert: Toxic language detected</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="destructive" className="rounded-xl font-bold" onClick={handleBanUser}>Ban User</Button>
              <Button size="sm" variant="outline" className="rounded-xl font-bold" onClick={handleReviewLog}>Review Log</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DisputeResolutionTab() {
  const { toast } = useToast()
  const disputes = [
    { id: "DIS-001", client: "John D.", target: "Driver Mike", issue: "Delayed Pickup", amount: "$45.00", status: "Pending" },
    { id: "DIS-002", client: "Elena R.", target: "Host David", issue: "Incomplete Safari", amount: "$450.00", status: "Urgent" },
  ]

  const handleOpenTicket = (id: string) => {
    toast({ title: "Ticket Opened", description: `Opening support ticket for ${id}...` })
  }

  const handleViewLogs = (id: string) => {
    toast({ title: "Loading Logs", description: `Fetching activity logs for ${id}...` })
  }

  const handleRefundClient = (id: string) => {
    toast({ title: "Refund Initiated", description: `Processing refund for dispute ${id}...` })
  }

  const handlePayPartner = (id: string) => {
    toast({ title: "Payment Processing", description: `Releasing payment to partner for ${id}...` })
  }

  const handleEscalate = (id: string) => {
    toast({ title: "Escalated to Legal", description: `Dispute ${id} has been escalated to legal team.`, variant: "destructive" })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="text-xl font-black flex items-center gap-2"><Gavel className="w-6 h-6 text-red-600" /> Dispute Resolution</CardTitle>
        <Badge variant="destructive">2 ACTIVE DISPUTES</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {disputes.map(d => (
          <div key={d.id} className="p-5 bg-white border-2 border-red-50 rounded-2xl shadow-sm space-y-4">
            <div className="flex justify-between items-start">
              <div className="flex items-center gap-3">
                <div className="p-2 bg-red-50 rounded-lg"><AlertCircle className="w-5 h-5 text-red-600" /></div>
                <div>
                  <h4 className="font-bold text-sm">{d.issue} - {d.id}</h4>
                  <p className="text-xs text-gray-500">Client: {d.client} vs {d.target}</p>
                </div>
              </div>
              <Badge variant={d.status === 'Urgent' ? 'destructive' : 'secondary'}>{d.status}</Badge>
            </div>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="p-3 bg-gray-50 rounded-2xl">
                <p className="text-gray-400 mb-1">Claim Amount</p>
                <p className="font-black text-lg">{d.amount}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-2xl flex flex-col justify-center">
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 h-8 text-[10px] rounded-lg" onClick={() => handleOpenTicket(d.id)}>Open Ticket</Button>
                  <Button size="sm" variant="outline" className="flex-1 h-8 text-[10px] rounded-lg" onClick={() => handleViewLogs(d.id)}>View Logs</Button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1 h-10 text-white font-bold rounded-xl" onClick={() => handleRefundClient(d.id)}>Refund Client</Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 flex-1 h-10 text-white font-bold rounded-xl" onClick={() => handlePayPartner(d.id)}>Pay Partner</Button>
              <Button size="sm" variant="outline" className="flex-1 h-10 font-bold border-gray-200 rounded-xl" onClick={() => handleEscalate(d.id)}>Legal Escalate</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function PaymentsTab() {
  const { toast } = useToast()

  const handleExportLedger = () => {
    toast({ title: "Exporting Ledger", description: "Generating financial report for download..." })
  }

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 border-none shadow-sm bg-blue-50/50 rounded-3xl"><p className="text-[10px] text-blue-600 font-black uppercase tracking-widest">Pending Payouts</p><p className="text-3xl font-black">$12,450</p></Card>
        <Card className="p-6 border-none shadow-sm bg-green-50/50 rounded-3xl"><p className="text-[10px] text-green-600 font-black uppercase tracking-widest">Total Commissions</p><p className="text-3xl font-black text-green-600">$8,230</p></Card>
        <Card className="p-6 border-none shadow-sm bg-red-50/50 rounded-3xl"><p className="text-[10px] text-red-600 font-black uppercase tracking-widest">Refunds Processed</p><p className="text-3xl font-black text-red-500">$1,120</p></Card>
      </div>
      <Card className="border-none shadow-sm rounded-[2rem] bg-white">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="text-xl font-black">Financial Ledger</CardTitle>
          <Button size="sm" variant="outline" className="rounded-xl" onClick={handleExportLedger}><DollarSign className="w-4 h-4 mr-2" /> Export</Button>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {[1,2,3,4].map(i => (
              <div key={i} className="py-4 flex justify-between items-center text-sm group">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center"><CreditCard className="w-5 h-5 text-green-600" /></div>
                  <div><p className="font-bold">Booking #BK-45{i}</p><p className="text-[10px] text-gray-400">Dec 16, 2025 • M-Pesa • TID: {800+i}</p></div>
                </div>
                <div className="text-right"><p className="font-black text-green-600">+$120.00</p><Badge variant="outline" className="text-[10px] font-bold">Settled</Badge></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsTab() {
  const { toast } = useToast()
  const [commission, setCommission] = useState("20")
  const [currency, setCurrency] = useState("USD / KES (Auto)")

  const handleSaveConfig = () => {
    toast({ title: "Configuration Saved", description: `Platform settings updated. Commission: ${commission}%, Currency: ${currency}` })
  }

  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader><CardTitle className="text-xl font-black">Enterprise Controls</CardTitle></CardHeader>
      <CardContent className="space-y-8">
        <div className="grid md:grid-cols-2 gap-8">
          <div className="space-y-2">
            <Label className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Global Commission (%)</Label>
            <Input value={commission} onChange={(e) => setCommission(e.target.value)} type="number" className="h-14 text-xl font-black rounded-2xl bg-[#f8f9fa] border-none" />
          </div>
          <div className="space-y-2">
            <Label className="text-[10px] text-gray-400 font-black uppercase tracking-widest">Settlement Currency</Label>
            <Input value={currency} onChange={(e) => setCurrency(e.target.value)} className="h-14 font-bold rounded-2xl bg-[#f8f9fa] border-none" />
          </div>
        </div>
        <div className="pt-8 border-t border-gray-100 space-y-4">
          <h4 className="font-black text-[10px] uppercase tracking-[0.3em] text-gray-400">Connectivity & Alerts</h4>
          <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border-l-4 border-green-500">
            <div><p className="text-sm font-bold">WhatsApp Operations Hook</p><p className="text-[10px] text-gray-500">Fleet & Booking notifications active</p></div>
            <Badge className="bg-green-600">Active</Badge>
          </div>
          <div className="flex items-center justify-between p-5 bg-gray-50 rounded-2xl border-l-4 border-blue-500">
            <div><p className="text-sm font-bold">Two-Factor Auth</p><p className="text-[10px] text-gray-500">Mandatory for Super Admins</p></div>
            <Badge className="bg-blue-600">Enforced</Badge>
          </div>
        </div>
        <Button className="w-full bg-[#ff7e29] h-16 text-lg font-black rounded-2xl shadow-2xl shadow-orange-200 transition-all hover:scale-[1.02]" onClick={handleSaveConfig}>
          Save Platform Configuration
        </Button>
      </CardContent>
    </Card>
  )
}

function SystemHealthTab() {
  return (
    <Card className="border-none shadow-sm rounded-[2rem] bg-white">
      <CardHeader><CardTitle className="text-xl font-black">Live Cluster Monitor</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-8">
          <div className="grid md:grid-cols-3 gap-8">
            <div className="p-8 rounded-[2rem] bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">CPU Load</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4"><div className="h-full bg-green-500 w-[24%] transition-all" /></div>
              <p className="text-4xl font-black">24%</p>
            </div>
            <div className="p-8 rounded-[2rem] bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Memory</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4"><div className="h-full bg-blue-500 w-[62%] transition-all" /></div>
              <p className="text-4xl font-black">4.2GB</p>
            </div>
            <div className="p-8 rounded-[2rem] bg-gray-50 border border-gray-100">
              <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest mb-4">Network</p>
              <div className="h-3 w-full bg-gray-200 rounded-full overflow-hidden mb-4"><div className="h-full bg-purple-500 w-[12%] transition-all" /></div>
              <p className="text-4xl font-black">1.2<span className="text-sm font-bold">MB/s</span></p>
            </div>
          </div>
          <div className="p-8 rounded-[2rem] bg-blue-900 text-white flex justify-between items-center">
            <div className="flex items-center gap-6">
              <div className="w-16 h-16 rounded-2xl bg-white/10 flex items-center justify-center"><Globe className="w-8 h-8" /></div>
              <div><h4 className="text-2xl font-black">Global CDN Nodes</h4><p className="text-white/60 font-medium">8/8 Nodes functioning perfectly across 4 continents.</p></div>
            </div>
            <Badge className="bg-white text-blue-900 font-bold px-4 py-2">Optimized</Badge>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
