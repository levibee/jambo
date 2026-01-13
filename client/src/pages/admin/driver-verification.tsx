"use client"

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Textarea } from "@/components/ui/textarea";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { 
  UserCheck, 
  Shield, 
  FileText, 
  AlertCircle,
  CheckCircle2,
  XCircle,
  Eye,
  Clock,
  User,
  Upload,
  ChevronRight,
  Search,
  Filter,
  Camera,
  CreditCard,
  Car,
  BadgeCheck,
  AlertTriangle,
  Calendar,
  X,
  Check,
  Download,
  MessageSquare
} from "lucide-react";
import { Input } from "@/components/ui/input";

const applicants = [
  {
    id: "DRV-001",
    name: "John Kamau",
    email: "john.kamau@email.com",
    phone: "+254 712 345 678",
    role: "Driver",
    status: "Pending",
    appliedDate: "Jan 10, 2026",
    photo: "",
    documents: {
      nationalId: { status: "Uploaded", file: "national_id.pdf" },
      driverLicense: { status: "Uploaded", file: "license.pdf" },
      psvBadge: { status: "Uploaded", file: "psv_badge.pdf" },
      goodConduct: { status: "Pending", file: null },
      vehicleDocs: { status: "Uploaded", file: "vehicle_docs.pdf" },
      profilePhoto: { status: "Uploaded", file: "photo.jpg" }
    }
  },
  {
    id: "DRV-002",
    name: "Mary Wanjiku",
    email: "mary.w@email.com",
    phone: "+254 723 456 789",
    role: "Driver",
    status: "In Review",
    appliedDate: "Jan 08, 2026",
    photo: "",
    documents: {
      nationalId: { status: "Approved", file: "national_id.pdf" },
      driverLicense: { status: "Approved", file: "license.pdf" },
      psvBadge: { status: "In Review", file: "psv_badge.pdf" },
      goodConduct: { status: "Approved", file: "good_conduct.pdf" },
      vehicleDocs: { status: "In Review", file: "vehicle_docs.pdf" },
      profilePhoto: { status: "Approved", file: "photo.jpg" }
    }
  },
  {
    id: "HST-001",
    name: "Peter Ochieng",
    email: "peter.o@email.com",
    phone: "+254 734 567 890",
    role: "Safari Host",
    status: "Approved",
    appliedDate: "Jan 05, 2026",
    photo: "",
    documents: {
      nationalId: { status: "Approved", file: "national_id.pdf" },
      driverLicense: { status: "N/A", file: null },
      psvBadge: { status: "N/A", file: null },
      goodConduct: { status: "Approved", file: "good_conduct.pdf" },
      vehicleDocs: { status: "N/A", file: null },
      profilePhoto: { status: "Approved", file: "photo.jpg" }
    }
  },
  {
    id: "DRV-003",
    name: "Samuel Mwangi",
    email: "sam.m@email.com",
    phone: "+254 745 678 901",
    role: "Driver",
    status: "Rejected",
    appliedDate: "Jan 03, 2026",
    rejectionNote: "PSV Badge expired. Please upload valid documentation.",
    photo: "",
    documents: {
      nationalId: { status: "Approved", file: "national_id.pdf" },
      driverLicense: { status: "Approved", file: "license.pdf" },
      psvBadge: { status: "Rejected", file: "psv_badge.pdf" },
      goodConduct: { status: "Approved", file: "good_conduct.pdf" },
      vehicleDocs: { status: "Approved", file: "vehicle_docs.pdf" },
      profilePhoto: { status: "Approved", file: "photo.jpg" }
    }
  }
];

const stats = [
  { label: "Pending Review", value: "12", icon: Clock, color: "text-orange-600", bg: "bg-orange-50" },
  { label: "In Review", value: "5", icon: Eye, color: "text-blue-600", bg: "bg-blue-50" },
  { label: "Approved", value: "156", icon: CheckCircle2, color: "text-green-600", bg: "bg-green-50" },
  { label: "Rejected", value: "8", icon: XCircle, color: "text-red-600", bg: "bg-red-50" }
];

const documentTypes = [
  { key: "nationalId", label: "National ID / Passport", icon: CreditCard },
  { key: "driverLicense", label: "Driver License", icon: Car },
  { key: "psvBadge", label: "PSV Badge", icon: BadgeCheck },
  { key: "goodConduct", label: "Good Conduct", icon: Shield },
  { key: "vehicleDocs", label: "Vehicle Documents", icon: FileText },
  { key: "profilePhoto", label: "Profile Photo", icon: Camera }
];

export default function DriverVerification() {
  const [selectedApplicant, setSelectedApplicant] = useState<typeof applicants[0] | null>(null);
  const [filterStatus, setFilterStatus] = useState("all");
  const [rejectionNote, setRejectionNote] = useState("");
  const { toast } = useToast();

  const handleApprove = () => {
    toast({
      title: "Application Approved",
      description: `${selectedApplicant?.name} has been approved as a driver.`,
    });
    setSelectedApplicant(null);
  };

  const handleReject = () => {
    if (!rejectionNote.trim()) {
      toast({
        title: "Rejection Note Required",
        description: "Please provide a reason for rejecting this application.",
        variant: "destructive",
      });
      return;
    }
    toast({
      title: "Application Rejected",
      description: `${selectedApplicant?.name}'s application has been rejected.`,
    });
    setSelectedApplicant(null);
    setRejectionNote("");
  };

  const handleExport = () => {
    toast({
      title: "Export Started",
      description: "Driver verification data is being exported to CSV...",
    });
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Approved": return "bg-green-50 text-green-600";
      case "Pending": return "bg-orange-50 text-orange-600";
      case "In Review": return "bg-blue-50 text-blue-600";
      case "Rejected": return "bg-red-50 text-red-600";
      case "Uploaded": return "bg-gray-100 text-gray-600";
      case "N/A": return "bg-gray-50 text-gray-400";
      default: return "bg-gray-50 text-gray-400";
    }
  };

  const filteredApplicants = applicants.filter(a => 
    filterStatus === "all" || a.status.toLowerCase().replace(" ", "-") === filterStatus
  );

  return (
    <div className="min-h-screen bg-gray-50/50">
      <Navbar />
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-4">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-gray-900">Driver Verification Center</h1>
            <p className="text-gray-500 font-medium">Review and approve driver & host applications.</p>
          </div>
          <div className="flex gap-3">
            <Button onClick={handleExport} variant="outline" className="rounded-xl border-gray-200 font-bold bg-white">
              <Download className="w-4 h-4 mr-2" /> Export
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-10">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm rounded-3xl bg-white overflow-hidden cursor-pointer hover:shadow-md transition-shadow" onClick={() => setFilterStatus(stat.label.toLowerCase().replace(" ", "-"))}>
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

        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-8">
          <div className="flex gap-2 flex-wrap">
            {["all", "pending", "in-review", "approved", "rejected"].map((status) => (
              <Button
                key={status}
                variant={filterStatus === status ? "default" : "outline"}
                className={`rounded-xl font-bold capitalize ${filterStatus === status ? "bg-orange-600 text-white" : ""}`}
                onClick={() => setFilterStatus(status)}
              >
                {status === "all" ? "All Applications" : status.replace("-", " ")}
              </Button>
            ))}
          </div>
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input placeholder="Search applicants..." className="pl-10 h-10 rounded-xl w-64 font-bold" />
          </div>
        </div>

        <Card className="border-none shadow-sm rounded-[2.5rem] bg-white overflow-hidden">
          <CardContent className="p-0">
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-gray-50/50">
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Applicant</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Role</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Applied</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Documents</th>
                    <th className="px-6 py-4 text-[10px] font-black text-gray-400 uppercase tracking-widest">Status</th>
                    <th className="px-6 py-4"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-50">
                  {filteredApplicants.map((applicant, i) => (
                    <tr key={i} className="hover:bg-gray-50/50 transition-colors">
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-sm font-black text-gray-400">
                            {applicant.name.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div>
                            <p className="font-black text-gray-900">{applicant.name}</p>
                            <p className="text-[10px] text-gray-400 font-bold">{applicant.email}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`${applicant.role === 'Driver' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'} border-none font-bold`}>
                          {applicant.role}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 font-bold text-gray-500">{applicant.appliedDate}</td>
                      <td className="px-6 py-4">
                        <div className="flex gap-1">
                          {Object.values(applicant.documents).filter(d => d.status !== "N/A").length} / 
                          {Object.values(applicant.documents).filter(d => d.status !== "N/A").length} Uploaded
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <Badge className={`${getStatusColor(applicant.status)} border-none font-black text-[10px] tracking-widest uppercase`}>
                          {applicant.status}
                        </Badge>
                      </td>
                      <td className="px-6 py-4 text-right">
                        <Button 
                          variant="ghost" 
                          size="sm" 
                          className="rounded-xl font-black text-xs text-orange-600 uppercase tracking-widest"
                          onClick={() => setSelectedApplicant(applicant)}
                        >
                          Review <Eye className="w-3 h-3 ml-2" />
                        </Button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </CardContent>
        </Card>

        <Dialog open={!!selectedApplicant} onOpenChange={() => setSelectedApplicant(null)}>
          <DialogContent className="max-w-4xl rounded-3xl max-h-[90vh] overflow-y-auto">
            {selectedApplicant && (
              <>
                <DialogHeader className="pb-6 border-b">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-16 h-16 rounded-2xl bg-gray-100 flex items-center justify-center text-xl font-black text-gray-400">
                        {selectedApplicant.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <DialogTitle className="text-2xl font-black">{selectedApplicant.name}</DialogTitle>
                        <p className="text-gray-500 font-medium">{selectedApplicant.email} • {selectedApplicant.phone}</p>
                        <div className="flex gap-2 mt-2">
                          <Badge className={`${selectedApplicant.role === 'Driver' ? 'bg-blue-50 text-blue-600' : 'bg-purple-50 text-purple-600'} border-none font-bold`}>
                            {selectedApplicant.role}
                          </Badge>
                          <Badge className={`${getStatusColor(selectedApplicant.status)} border-none font-black text-[10px] tracking-widest uppercase`}>
                            {selectedApplicant.status}
                          </Badge>
                        </div>
                      </div>
                    </div>
                  </div>
                </DialogHeader>

                <div className="py-6 space-y-6">
                  <div>
                    <h3 className="text-sm font-black text-gray-400 uppercase tracking-widest mb-4">Uploaded Documents</h3>
                    <div className="grid md:grid-cols-2 gap-4">
                      {documentTypes.map((doc) => {
                        const docStatus = selectedApplicant.documents[doc.key as keyof typeof selectedApplicant.documents];
                        if (docStatus.status === "N/A") return null;
                        return (
                          <div key={doc.key} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-white flex items-center justify-center">
                                <doc.icon className="w-5 h-5 text-gray-400" />
                              </div>
                              <div>
                                <p className="font-bold text-gray-900 text-sm">{doc.label}</p>
                                <p className="text-[10px] text-gray-400">{docStatus.file || "Not uploaded"}</p>
                              </div>
                            </div>
                            <div className="flex items-center gap-2">
                              <Badge className={`${getStatusColor(docStatus.status)} border-none font-bold text-[10px]`}>
                                {docStatus.status}
                              </Badge>
                              {docStatus.file && (
                                <Button variant="ghost" size="icon" className="rounded-lg w-8 h-8">
                                  <Eye className="w-4 h-4" />
                                </Button>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {selectedApplicant.status === "Rejected" && selectedApplicant.rejectionNote && (
                    <div className="p-4 bg-red-50 rounded-xl border border-red-100">
                      <p className="text-xs font-black text-red-600 uppercase tracking-widest mb-2">Rejection Note</p>
                      <p className="text-sm font-medium text-red-900">{selectedApplicant.rejectionNote}</p>
                    </div>
                  )}

                  {selectedApplicant.status !== "Approved" && selectedApplicant.status !== "Rejected" && (
                    <div className="space-y-4 pt-6 border-t">
                      <div className="space-y-2">
                        <label className="text-xs font-black text-gray-400 uppercase tracking-widest">Rejection Note (if rejecting)</label>
                        <Textarea 
                          placeholder="Provide reason for rejection..."
                          className="rounded-xl"
                          value={rejectionNote}
                          onChange={(e) => setRejectionNote(e.target.value)}
                        />
                      </div>
                      
                      <div className="flex gap-4">
                        <Button 
                          variant="outline" 
                          onClick={handleReject}
                          className="flex-1 h-14 rounded-xl font-black text-red-600 border-red-200 hover:bg-red-50"
                        >
                          <X className="w-5 h-5 mr-2" /> Reject Application
                        </Button>
                        <Button 
                          onClick={handleApprove}
                          className="flex-1 h-14 rounded-xl font-black bg-green-600 hover:bg-green-700 text-white"
                        >
                          <Check className="w-5 h-5 mr-2" /> Approve Application
                        </Button>
                      </div>
                    </div>
                  )}
                </div>
              </>
            )}
          </DialogContent>
        </Dialog>
      </main>
    </div>
  );
}
