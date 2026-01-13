"use client"

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { 
  CreditCard, 
  DollarSign, 
  TrendingUp, 
  ArrowUpRight, 
  History,
  Download,
  Filter,
  CheckCircle2
} from "lucide-react";

export default function CommissionsAdmin() {
  const { toast } = useToast();

  const handleExport = () => {
    toast({
      title: "Exporting PDF",
      description: "Your commission report is being generated...",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Commissions & Revenue</h1>
            <p className="text-gray-500 font-medium">Track payouts for hosts, drivers, and partners.</p>
          </div>
          <Button onClick={handleExport} className="rounded-xl bg-orange-600 hover:bg-orange-700 text-white font-black px-6">
            <Download className="w-4 h-4 mr-2" /> Export PDF
          </Button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {[
            { label: "Total Revenue", value: "$124,500", icon: TrendingUp, color: "text-blue-600", bg: "bg-blue-50" },
            { label: "Pending Payouts", value: "$12,400", icon: DollarSign, color: "text-orange-600", bg: "bg-orange-50" },
            { label: "Net Profit", value: "$31,200", icon: CreditCard, color: "text-green-600", bg: "bg-green-50" }
          ].map((stat, i) => (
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

        <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
          <CardHeader className="p-8 border-b border-gray-50 flex flex-row items-center justify-between">
            <CardTitle className="text-xl font-black">Commission Logs</CardTitle>
            <Button variant="ghost" size="sm" className="rounded-xl font-black text-xs uppercase tracking-widest">
              <Filter className="w-4 h-4 mr-2" /> Filter
            </Button>
          </CardHeader>
          <CardContent className="p-0">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Recipient</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Booking ID</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Amount</th>
                  <th className="px-8 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {[
                  { name: "Peter K.", role: "Host", id: "BK-123", amount: "$342.00", status: "Paid" },
                  { name: "Mike O.", role: "Driver", id: "BK-124", amount: "$45.00", status: "Pending" }
                ].map((row, i) => (
                  <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                    <td className="px-8 py-6 font-black text-gray-900">{row.name}</td>
                    <td className="px-8 py-6 font-bold text-gray-500 text-sm uppercase tracking-widest">{row.role}</td>
                    <td className="px-8 py-6 font-bold text-gray-500 text-sm">{row.id}</td>
                    <td className="px-8 py-6 font-black text-gray-900">{row.amount}</td>
                    <td className="px-8 py-6">
                      <Badge className={row.status === 'Paid' ? 'bg-green-50 text-green-600' : 'bg-orange-50 text-orange-600'}>
                        {row.status}
                      </Badge>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
      </main>
    </div>
  );
}
