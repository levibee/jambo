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
  Users,
  UserCheck,
  Car,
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
  Clock
} from "lucide-react"

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  const stats = [
    { label: "Active Live Streams", value: "12", change: "+3 this hour", icon: Radio, color: "text-red-500" },
    { label: "Total Users", value: "8,542", change: "+124 this week", icon: Users, color: "text-blue-500" },
    { label: "Active Transfers", value: "23", change: "Across 4 cities", icon: Car, color: "text-[#ff7e29]" },
    { label: "Disputes Pending", value: "4", change: "2 urgent", icon: Gavel, color: "text-red-600" },
  ]

  const menuItems = [
    { icon: LayoutDashboard, label: "Overview", value: "overview" },
    { icon: Radio, label: "Live Monitoring", value: "streams" },
    { icon: Users, label: "User Management", value: "users" },
    { icon: Car, label: "Transfers", value: "transfers" },
    { icon: Map, label: "Safaris (CMS)", value: "safaris" },
    { icon: UserCheck, label: "Verifications", value: "verifications" },
    { icon: Flag, label: "Moderation", value: "moderation" },
    { icon: Gavel, label: "Dispute Resolution", value: "disputes" },
    { icon: DollarSign, label: "Payments", value: "payments" },
    { icon: Settings, label: "Settings", value: "settings" },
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
              <p className="text-gray-600">Enterprise-grade platform management</p>
            </motion.div>
          </div>

          <div className="flex flex-col lg:flex-row gap-8">
            <aside className="w-full lg:w-64 space-y-2">
              {menuItems.map((item) => (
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
                  {activeTab === "safaris" && <SafariCMSTab />}
                  {activeTab === "verifications" && <VerificationsTab />}
                  {activeTab === "moderation" && <ModerationTab />}
                  {activeTab === "disputes" && <DisputeResolutionTab />}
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
      <div className="grid md:grid-cols-2 gap-6">
        <Card className="border-none shadow-sm">
          <CardHeader><CardTitle>Operational Health</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="p-4 bg-green-50 rounded-xl border border-green-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-green-800">Server Status: Online</p>
                  <p className="text-xs text-green-700">Uptime: 99.9% • All Regions</p>
                </div>
                <CheckCircle2 className="text-green-600 w-6 h-6" />
              </div>
              <div className="p-4 bg-blue-50 rounded-xl border border-blue-100 flex justify-between items-center">
                <div>
                  <p className="font-bold text-blue-800">API Gateway: Active</p>
                  <p className="text-xs text-blue-700">14/14 Microservices healthy</p>
                </div>
                <Shield className="text-blue-600 w-6 h-6" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card className="border-none shadow-sm">
          <CardHeader><CardTitle>Recent Activity Audit</CardTitle></CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { time: "2m ago", action: "Admin #01 updated commission for Host #24", icon: History },
                { time: "15m ago", action: "System auto-assigned Driver #88 to Transfer #T-902", icon: Clock },
                { time: "45m ago", action: "New Safari 'Mara 3-Day' published by Content Team", icon: Map },
              ].map((act, i) => (
                <div key={i} className="flex items-start gap-3 text-sm">
                  <div className="mt-1 p-1 bg-gray-100 rounded"><act.icon className="w-3 h-3 text-gray-500" /></div>
                  <p className="text-gray-700 flex-1">{act.action} <span className="text-xs text-gray-400 block">{act.time}</span></p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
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
                <p className="text-xs text-gray-500">{s.host} • {s.viewers} viewers • {s.duration}</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="outline">Watch Stream</Button>
              <Button size="sm" variant="destructive">Kill Session</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function UserManagementTab() {
  const users = [
    { id: 1, name: "Alice Johnson", email: "alice@example.com", role: "Client", status: "Active", spend: "$1,240" },
    { id: 2, name: "Driver Mike", email: "mike@jambo.com", role: "Driver", status: "Active", rating: "4.9" },
    { id: 3, name: "Host Sarah", email: "sarah@guide.com", role: "Host", status: "Active", experiences: 8 },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <CardTitle>User Directory</CardTitle>
        <div className="flex gap-2">
          <Input placeholder="Search by name, email, or ID..." className="h-9 w-64" />
          <Button size="sm" variant="outline"><Filter className="w-4 h-4 mr-2" /> Filters</Button>
          <Button size="sm"><Search className="w-4 h-4" /></Button>
        </div>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead><tr className="text-gray-500 border-b"><th className="pb-4 text-left">User</th><th className="pb-4 text-left">Role</th><th className="pb-4 text-left">Metrics</th><th className="pb-4 text-left">Status</th><th className="pb-4 text-right">Actions</th></tr></thead>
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
                  <td className="py-4 text-right"><Button variant="ghost" size="sm">Manage Profile</Button></td>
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
  const transfers = [
    { id: "T-902", route: "JKIA Airport → Westlands", driver: "Mike K.", status: "In Transit", time: "Arriving in 12m" },
    { id: "T-903", route: "Karen → Airport", driver: "Assigned: David", status: "Scheduled", time: "Pickup: 16:30" },
    { id: "T-904", route: "Nairobi Terminus → Hilton", driver: "None", status: "Unassigned", time: "Pickup: 18:00" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Fleet Operations</CardTitle>
        <div className="flex gap-2">
          <Button size="sm" variant="outline">Schedule Transfer</Button>
          <Button size="sm">Auto-Assign Engines</Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {transfers.map(t => (
          <div key={t.id} className="p-4 border rounded-xl flex items-center justify-between hover:shadow-md transition-shadow">
            <div>
              <p className="font-bold text-sm flex items-center gap-2">{t.route} <Badge variant="outline" className="text-[10px]">{t.id}</Badge></p>
              <p className="text-xs text-gray-500 mt-1">{t.time} • Driver: {t.driver}</p>
            </div>
            <div className="flex items-center gap-4">
              <Badge variant={t.status === 'Unassigned' ? 'destructive' : 'default'}>{t.status}</Badge>
              <Button size="sm" variant="ghost">Track</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function SafariCMSTab() {
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>Safari CMS (Content Management)</CardTitle>
        <Button size="sm" className="bg-[#ff7e29]"><TrendingUp className="w-4 h-4 mr-2" /> New Safari Package</Button>
      </CardHeader>
      <CardContent>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {[
            { title: "Amboseli Elephant Trail", days: 3, price: "$850", status: "Published" },
            { title: "Masai Mara Grand Tour", days: 5, price: "$1,200", status: "Draft" },
          ].map((s, i) => (
            <div key={i} className="p-4 bg-gray-50 rounded-2xl border-2 border-dashed border-gray-200">
              <div className="flex justify-between items-start mb-3">
                <p className="font-bold text-sm">{s.title}</p>
                <Badge variant={s.status === 'Published' ? 'default' : 'outline'}>{s.status}</Badge>
              </div>
              <p className="text-xs text-gray-500 mb-4">{s.days} Days • From {s.price}</p>
              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1">Edit</Button>
                <Button size="sm" variant="ghost">Preview</Button>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}

function VerificationsTab() {
  const apps = [
    { id: 1, name: "David Omondi", type: "Driver", docs: "4/4 (Verified)", date: "Dec 14" },
    { id: 2, name: "Sarah Guide", type: "Host", docs: "2/4 (Pending)", date: "Dec 15" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader><CardTitle>Identity Verification Queue</CardTitle></CardHeader>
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
              <Button size="sm">Verify Identity</Button>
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
      <CardHeader><CardTitle>Safety & Content Moderation</CardTitle></CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="p-4 bg-red-50 border border-red-100 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-600" />
              <div>
                <p className="text-sm font-bold">Flagged Live Chat: Room #88</p>
                <p className="text-xs text-red-700">Keyword Alert: Toxic language detected</p>
              </div>
            </div>
            <div className="flex gap-2">
              <Button size="sm" variant="destructive">Ban User</Button>
              <Button size="sm" variant="outline">Review Log</Button>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DisputeResolutionTab() {
  const disputes = [
    { id: "DIS-001", client: "John D.", target: "Driver Mike", issue: "Delayed Pickup", amount: "$45.00", status: "Pending" },
    { id: "DIS-002", client: "Elena R.", target: "Host David", issue: "Incomplete Safari", amount: "$450.00", status: "Urgent" },
  ]
  return (
    <Card className="border-none shadow-sm">
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle className="flex items-center gap-2 font-bold"><Gavel className="w-6 h-6 text-red-600" /> Dispute Resolution Center</CardTitle>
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
              <div className="p-3 bg-gray-50 rounded-xl">
                <p className="text-gray-400 mb-1">Claim Amount</p>
                <p className="font-bold text-lg">{d.amount}</p>
              </div>
              <div className="p-3 bg-gray-50 rounded-xl flex flex-col justify-center">
                <div className="flex gap-2">
                  <Button size="sm" className="flex-1 h-8 text-[10px]">Open Ticket</Button>
                  <Button size="sm" variant="outline" className="flex-1 h-8 text-[10px]">View Logs</Button>
                </div>
              </div>
            </div>
            <div className="flex gap-2 pt-2">
              <Button size="sm" className="bg-green-600 hover:bg-green-700 flex-1 h-10 text-white font-bold">Resolve: Refund Client</Button>
              <Button size="sm" className="bg-red-600 hover:bg-red-700 flex-1 h-10 text-white font-bold">Resolve: Pay Partner</Button>
              <Button size="sm" variant="outline" className="flex-1 h-10 font-bold border-gray-200">Escalate to Legal</Button>
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  )
}

function PaymentsTab() {
  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="p-4 border-none shadow-sm bg-blue-50/50"><p className="text-xs text-blue-600 font-bold">Pending Payouts</p><p className="text-2xl font-bold">$12,450</p></Card>
        <Card className="p-4 border-none shadow-sm bg-green-50/50"><p className="text-xs text-green-600 font-bold">Total Commissions</p><p className="text-2xl font-bold text-green-600">$8,230</p></Card>
        <Card className="p-4 border-none shadow-sm bg-red-50/50"><p className="text-xs text-red-600 font-bold">Refunds Processed</p><p className="text-2xl font-bold text-red-500">$1,120</p></Card>
      </div>
      <Card className="border-none shadow-sm">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle>Finance Engine & Ledger</CardTitle>
          <Button size="sm" variant="outline"><DollarSign className="w-4 h-4 mr-2" /> Export Financials</Button>
        </CardHeader>
        <CardContent>
          <div className="divide-y">
            {[1,2,3,4].map(i => (
              <div key={i} className="py-4 flex justify-between items-center text-sm group">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center"><CreditCard className="w-4 h-4 text-green-600" /></div>
                  <div><p className="font-bold">Booking #BK-45{i}</p><p className="text-xs text-gray-400">Dec 16, 2025 • M-Pesa • Terminal ID: {800+i}</p></div>
                </div>
                <div className="text-right"><p className="font-bold text-green-600">+$120.00</p><Badge variant="outline" className="text-[10px]">Settled</Badge></div>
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
      <CardHeader><CardTitle>Enterprise Controls</CardTitle></CardHeader>
      <CardContent className="space-y-6">
        <div className="grid md:grid-cols-2 gap-6">
          <div className="space-y-2">
            <Label className="text-xs text-gray-500 font-bold">GLOBAL COMMISSION RATE (%)</Label>
            <Input defaultValue="20" type="number" className="h-12 text-lg font-bold" />
          </div>
          <div className="space-y-2">
            <Label className="text-xs text-gray-500 font-bold">SETTLEMENT CURRENCY</Label>
            <Input defaultValue="USD / KES (Auto-Convert)" className="h-12" />
          </div>
        </div>
        <div className="pt-6 border-t space-y-4">
          <h4 className="font-bold text-sm uppercase tracking-wider text-gray-400">Security & Alerts</h4>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-l-4 border-green-500">
            <div><p className="text-sm font-bold">WhatsApp Operations Hook</p><p className="text-xs text-gray-500">Fleet & Booking notifications active</p></div>
            <Badge className="bg-green-100 text-green-700">ACTIVE</Badge>
          </div>
          <div className="flex items-center justify-between p-4 bg-gray-50 rounded-xl border-l-4 border-blue-500">
            <div><p className="text-sm font-bold">Two-Factor Admin Login</p><p className="text-xs text-gray-500">Mandatory for Super Admins</p></div>
            <Badge className="bg-blue-100 text-blue-700">ENFORCED</Badge>
          </div>
        </div>
        <Button className="w-full bg-[#ff7e29] h-12 text-lg font-bold shadow-lg shadow-[#ff7e29]/20">Apply Platform Changes</Button>
      </CardContent>
    </Card>
  )
}
