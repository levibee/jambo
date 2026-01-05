"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import {
  LayoutDashboard,
  Video,
  Users,
  UserCheck,
  Car,
  DollarSign,
  Flag,
  AlertTriangle,
  TrendingUp,
  Settings,
  LogOut,
  Shield,
  Eye,
  Ban,
  CheckCircle,
  XCircle,
  ImageIcon,
  UserPlus,
  UserCog,
  Search,
  Filter,
  Download,
  Star,
  MapPin,
  Clock,
  Radio,
  Play,
  Calendar,
  CreditCard,
  Bell,
  Gift,
  Plus
} from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    { label: "Active Live Streams", value: "12", change: "+3 this hour", icon: Radio, color: "text-red-500" },
    { label: "Total Users", value: "8,542", change: "+124 this week", icon: Users, color: "text-blue-500" },
    { label: "Active Transfers", value: "23", change: "Across 4 cities", icon: Car, color: "text-[#ff7e29]" },
    { label: "Total Revenue", value: "$45,280", change: "+12% vs last month", icon: DollarSign, color: "text-green-500" },
  ]

  return (
    <div className="min-h-screen bg-[#fffaf5]">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
              <h1 className="text-4xl font-extrabold text-[#ff7e29] flex items-center gap-3">
                <Shield className="w-10 h-10" /> Admin Control Center
              </h1>
              <p className="text-gray-600">Platform-wide management and monitoring</p>
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-64 space-y-2">
              {[
                { icon: LayoutDashboard, label: "Overview", value: "overview" },
                { icon: Radio, label: "Live Monitoring", value: "streams" },
                { icon: Users, label: "User Management", value: "users" },
                { icon: Car, label: "Transfers", value: "transfers" },
                { icon: UserCheck, label: "Verifications", value: "verifications" },
                { icon: Flag, label: "Moderation", value: "moderation" },
                { icon: DollarSign, label: "Payments", value: "payments" },
                { icon: Settings, label: "Settings", value: "settings" },
              ].map((item) => (
                <button
                  key={item.value}
                  onClick={() => setActiveTab(item.value)}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all ${
                    activeTab === item.value 
                      ? "bg-[#ff7e29] text-white shadow-lg shadow-[#ff7e29]/20" 
                      : "text-gray-700 hover:bg-white hover:shadow-md"
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="font-medium text-sm">{item.label}</span>
                </button>
              ))}
            </aside>

            <main className="flex-1">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeTab}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.2 }}
                >
                  {activeTab === "overview" && <OverviewTab stats={stats} />}
                  {activeTab === "streams" && <LiveMonitoringTab />}
                  {activeTab === "users" && <UserManagementTab />}
                  {activeTab === "transfers" && <TransfersTab />}
                  {activeTab === "verifications" && <VerificationsTab />}
                  {activeTab === "moderation" && <ModerationTab />}
                  {activeTab === "payments" && <PaymentsTab />}
                  {activeTab === "settings" && <SettingsTab />}
                </motion.div>
              </AnimatePresence>
            </main>
          </div>
        </div>
      </div>
    </div>
  )
}

function OverviewTab({ stats }: { stats: any[] }) {
  return (
    <div className="space-y-8">
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <Card key={i} className="border-none shadow-sm">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-2xl bg-gray-50 ${stat.color}`}>
                  <stat.icon className="w-6 h-6" />
                </div>
                <Badge variant="outline" className="text-green-600 border-green-200 bg-green-50">{stat.change}</Badge>
              </div>
              <p className="text-sm text-gray-500 font-medium">{stat.label}</p>
              <h3 className="text-2xl font-bold mt-1">{stat.value}</h3>
            </CardContent>
          </Card>
        ))}
      </div>
      <Card className="border-none shadow-sm">
        <CardHeader><CardTitle>Operational Health</CardTitle></CardHeader>
        <CardContent>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="p-4 bg-green-50 rounded-xl border border-green-100">
              <p className="font-bold text-green-800">Server Status: Online</p>
              <p className="text-xs text-green-700">Uptime: 99.9%</p>
            </div>
            <div className="p-4 bg-blue-50 rounded-xl border border-blue-100">
              <p className="font-bold text-blue-800">Active APIs: 14/14</p>
              <p className="text-xs text-blue-700">All integrations working</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function LiveMonitoringTab() {
  const streams = [
    { id: 1, host: "Guide David", title: "Maasai Mara Live Safari", viewers: 452, duration: "45:12", status: "High Quality" },
    { id: 2, host: "Chef Maria", title: "Live Swahili Cooking", viewers: 124, duration: "12:05", status: "High Quality" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Live Stream Monitoring</CardTitle>
        <Badge variant="destructive" className="animate-pulse">12 ACTIVE</Badge>
      </CardHeader>
      <CardContent className="space-y-4">
        {streams.map(s => (
          <div key={s.id} className="p-4 bg-gray-50 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-16 h-10 bg-black rounded-lg flex items-center justify-center"><Play className="w-4 h-4 text-white" /></div>
              <div>
                <p className="font-bold text-sm">{s.title}</p>
                <p className="text-xs text-gray-500">{s.host} • {s.viewers} viewers</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Watch</Button>
              <Button size="sm" variant="destructive">Kill</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function UserManagementTab() {
  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Client", status: "Active" },
    { id: 2, name: "Driver Mike", email: "mike@jambo.com", role: "Driver", status: "Active" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>User Directory</CardTitle>
        <div className="flex gap-2">
          <Input placeholder="Search users..." className="h-9 w-64" />
          <Button size="sm"><Search className="w-4 h-4" /></Button>
        </div>
      </CardHeader>
      <CardContent>
        <table className="w-full text-sm">
          <thead><tr className="text-gray-500 border-b"><th className="pb-4 text-left">Name</th><th className="pb-4 text-left">Role</th><th className="pb-4 text-left">Status</th><th className="pb-4">Actions</th></tr></thead>
          <tbody className="divide-y">
            {users.map(u => (
              <tr key={u.id}>
                <td className="py-4 font-medium">{u.name}<br/><span className="text-xs text-gray-400">{u.email}</span></td>
                <td className="py-4"><Badge variant="outline">{u.role}</Badge></td>
                <td className="py-4"><Badge className="bg-green-100 text-green-700">{u.status}</Badge></td>
                <td className="py-4 text-center"><Button variant="ghost" size="sm">Edit</Button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </CardContent>
    </Card>
  )
}

function TransfersTab() {
  const transfers = [
    { id: "T-123", route: "JKIA → Westlands", driver: "Mike K.", status: "Assigned", time: "14:30" },
    { id: "T-124", route: "Karen → Airport", driver: "None", status: "Pending", time: "16:00" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Transfer Management</CardTitle>
        <Button size="sm">Auto-Assign All</Button>
      </CardHeader>
      <CardContent className="space-y-4">
        {transfers.map(t => (
          <div key={t.id} className="p-4 border rounded-xl flex items-center justify-between">
            <div>
              <p className="font-bold text-sm">{t.route}</p>
              <p className="text-xs text-gray-500">Scheduled: {t.time} • ID: {t.id}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={t.status === 'Pending' ? 'destructive' : 'default'}>{t.status}</Badge>
              <Button size="sm" variant="outline">{t.driver === 'None' ? 'Assign Driver' : `Reassign (${t.driver})`}</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function VerificationsTab() {
  const apps = [
    { id: 1, name: "David Omondi", type: "Driver", docs: "4/4 Uploaded", date: "Dec 14" },
    { id: 2, name: "Sarah Guide", type: "Host", docs: "2/4 Uploaded", date: "Dec 15" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader><CardTitle>Verification Queue</CardTitle></CardHeader>
      <CardContent className="space-y-4">
        {apps.map(a => (
          <div key={a.id} className="p-4 bg-blue-50/50 border border-blue-100 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center"><UserCheck className="w-5 h-5 text-blue-600" /></div>
              <div>
                <p className="font-bold text-sm">{a.name}</p>
                <p className="text-xs text-gray-500">{a.type} Application • {a.date}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-xs font-medium text-blue-700">{a.docs}</span>
              <Button size="sm">Review Docs</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function ModerationTab() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader><CardTitle>Content Moderation</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Flag className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-bold">User Report: Experience #452</p>
                <p className="text-xs text-red-700">Reason: Inappropriate behavior in chat</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="destructive">Ban Host</Button>
              <Button size="sm" variant="outline">Dismiss</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PaymentsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <Card className="p-4 border-none shadow-sm"><p className="text-xs text-gray-500">Pending Payouts</p><p className="text-xl font-bold">$12,450</p></Card>
        <Card className="p-4 border-none shadow-sm"><p className="text-xs text-gray-500">Total Commissions</p><p className="text-xl font-bold text-green-600">$8,230</p></Card>
        <Card className="p-4 border-none shadow-sm"><p className="text-xs text-gray-500">Refunds Processed</p><p className="text-xl font-bold text-red-500">$1,120</p></Card>
      </div>
      <Card className="border-none shadow-sm">
        <CardHeader><CardTitle>Transaction History</CardTitle></CardHeader>
        <CardContent>
          <div className="divide-y">
            {[1,2,3].map(i => (
              <div key={i} className="py-4 flex justify-between items-center text-sm">
                <div><p className="font-bold">Booking #BK-45{i}</p><p className="text-xs text-gray-400">Dec 16, 2025 • M-Pesa</p></div>
                <div className="text-right"><p className="font-bold text-green-600">+$120.00</p><Badge variant="outline">Success</Badge></div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}

function SettingsTab() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader><CardTitle>Platform Settings</CardTitle></CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label>Commission Rate (%)</Label>
            <Input defaultValue="20" type="number" />
          </div>
          <div className="space-y-2">
            <Label>Default Currency</Label>
            <Input defaultValue="USD" />
          </div>
        </div>
        <div className="pt-4 border-t space-y-4">
          <h4 className="font-bold text-sm">Notification Settings</h4>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">WhatsApp Webhooks</span>
            <Badge className="bg-green-100 text-green-700">ENABLED</Badge>
          </div>
          <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
            <span className="text-sm">Admin Email Alerts</span>
            <Badge className="bg-green-100 text-green-700">ENABLED</Badge>
          </div>
        </div>
        <Button className="w-full bg-[#ff7e29]">Save Changes</Button>
      </CardContent>
    </Card>
  )
}
