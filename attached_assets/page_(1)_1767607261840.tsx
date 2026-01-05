"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { AlertTriangle, Radio, Eye, Pause, Ban, CheckCircle, Flag, Volume2, Grid3x3, Maximize2 } from "lucide-react"

export default function AdminModeration() {
  const [viewMode, setViewMode] = useState<"grid" | "tabs">("grid")
  const [selectedStream, setSelectedStream] = useState<number | null>(null)

  const liveStreams = [
    {
      id: 1,
      title: "Safari Drive - Maasai Mara",
      host: "Safari Kenya Tours",
      viewers: 234,
      status: "clean",
      aiFlags: 0,
      userReports: 0,
    },
    {
      id: 2,
      title: "Cooking Class",
      host: "Chef Amina",
      viewers: 87,
      status: "warning",
      aiFlags: 1,
      userReports: 2,
    },
    {
      id: 3,
      title: "Beach Walk - Diani",
      host: "Coastal Adventures",
      viewers: 156,
      status: "clean",
      aiFlags: 0,
      userReports: 0,
    },
    {
      id: 4,
      title: "City Night Tour",
      host: "Urban Explorers",
      viewers: 92,
      status: "clean",
      aiFlags: 0,
      userReports: 1,
    },
  ]

  const flaggedContent = [
    {
      id: 1,
      type: "stream",
      title: "Cooking Class",
      host: "Chef Amina",
      reason: "Inappropriate language detected",
      timestamp: "2 mins ago",
      severity: "medium",
    },
    {
      id: 2,
      type: "video",
      title: "Street Food Tour",
      host: "Food Explorer",
      reason: "User reported content",
      timestamp: "15 mins ago",
      severity: "low",
    },
    {
      id: 3,
      type: "stream",
      title: "Market Tour",
      host: "Local Guide",
      reason: "Multiple AI flags - explicit content",
      timestamp: "1 hour ago",
      severity: "high",
    },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex items-center justify-between mb-8">
              <div>
                <h1 className="text-4xl font-extrabold text-[#ff7e29] mb-2">Admin Moderation Dashboard</h1>
                <p className="text-gray-600">Monitor and moderate all live streams and content</p>
              </div>
              <div className="flex items-center gap-2">
                <Badge variant="outline" className="px-4 py-2">
                  <Radio className="w-4 h-4 mr-2 text-red-500" />
                  {liveStreams.length} Live Streams
                </Badge>
              </div>
            </div>
          </motion.div>

          <Tabs defaultValue="live-monitor" className="space-y-6">
            <TabsList className="grid w-full grid-cols-4">
              <TabsTrigger
                value="live-monitor"
                className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
              >
                Live Monitor
              </TabsTrigger>
              <TabsTrigger value="flagged" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Flagged Content
              </TabsTrigger>
              <TabsTrigger value="hosts" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Host Management
              </TabsTrigger>
              <TabsTrigger value="settings" className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white">
                Settings
              </TabsTrigger>
            </TabsList>

            <TabsContent value="live-monitor" className="space-y-6">
              <Card>
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="flex items-center gap-2">
                      <Eye className="w-5 h-5 text-[#ff7e29]" />
                      All Live Streams
                    </CardTitle>
                    <div className="flex gap-2">
                      <Button
                        variant={viewMode === "grid" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("grid")}
                        className={viewMode === "grid" ? "bg-[#ff7e29] hover:bg-[#ff9548]" : ""}
                      >
                        <Grid3x3 className="w-4 h-4 mr-2" />
                        Grid View
                      </Button>
                      <Button
                        variant={viewMode === "tabs" ? "default" : "outline"}
                        size="sm"
                        onClick={() => setViewMode("tabs")}
                        className={viewMode === "tabs" ? "bg-[#ff7e29] hover:bg-[#ff9548]" : ""}
                      >
                        <Maximize2 className="w-4 h-4 mr-2" />
                        Tabs View
                      </Button>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  {viewMode === "grid" ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      {liveStreams.map((stream) => (
                        <div key={stream.id} className="border rounded-lg overflow-hidden">
                          <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
                            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                              <Radio className="w-3 h-3" />
                              LIVE
                            </div>
                            {stream.status === "warning" && (
                              <div className="absolute top-3 right-3 bg-yellow-500 text-white p-2 rounded-full">
                                <AlertTriangle className="w-4 h-4" />
                              </div>
                            )}
                            <div className="text-white text-center">
                              <Eye className="w-8 h-8 mx-auto mb-2 opacity-50" />
                              <p className="text-sm opacity-50">Live Stream Preview</p>
                            </div>
                          </div>
                          <div className="p-4 space-y-3">
                            <div>
                              <h4 className="font-semibold">{stream.title}</h4>
                              <p className="text-sm text-gray-600">by {stream.host}</p>
                            </div>
                            <div className="flex items-center justify-between text-sm">
                              <span className="flex items-center gap-1 text-gray-600">
                                <Eye className="w-4 h-4" />
                                {stream.viewers} watching
                              </span>
                              <div className="flex gap-2">
                                {stream.aiFlags > 0 && (
                                  <Badge variant="destructive" className="text-xs">
                                    {stream.aiFlags} AI Flag{stream.aiFlags > 1 ? "s" : ""}
                                  </Badge>
                                )}
                                {stream.userReports > 0 && (
                                  <Badge variant="outline" className="text-xs">
                                    {stream.userReports} Report{stream.userReports > 1 ? "s" : ""}
                                  </Badge>
                                )}
                              </div>
                            </div>
                            <div className="flex gap-2">
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Volume2 className="w-4 h-4 mr-1" />
                                Mute
                              </Button>
                              <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                                <Pause className="w-4 h-4 mr-1" />
                                Pause
                              </Button>
                              <Button variant="destructive" size="sm" className="flex-1">
                                <Ban className="w-4 h-4 mr-1" />
                                End
                              </Button>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-4">
                      <div className="flex gap-2 overflow-x-auto pb-2">
                        {liveStreams.map((stream) => (
                          <button
                            key={stream.id}
                            onClick={() => setSelectedStream(stream.id)}
                            className={`px-4 py-2 rounded-lg whitespace-nowrap transition-colors ${
                              selectedStream === stream.id ? "bg-[#ff7e29] text-white" : "bg-gray-100 hover:bg-gray-200"
                            }`}
                          >
                            {stream.title}
                            {stream.status === "warning" && (
                              <AlertTriangle className="w-3 h-3 inline ml-2 text-yellow-500" />
                            )}
                          </button>
                        ))}
                      </div>

                      {selectedStream && (
                        <div className="border rounded-lg overflow-hidden">
                          <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
                            <div className="absolute top-3 left-3 bg-red-500 text-white px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1 animate-pulse">
                              <Radio className="w-3 h-3" />
                              LIVE
                            </div>
                            <div className="text-white text-center">
                              <Eye className="w-12 h-12 mx-auto mb-2 opacity-50" />
                              <p className="opacity-50">Full Screen Stream Preview</p>
                            </div>
                          </div>
                          <div className="p-6 space-y-4">
                            {liveStreams
                              .filter((s) => s.id === selectedStream)
                              .map((stream) => (
                                <div key={stream.id}>
                                  <h3 className="font-bold text-xl mb-1">{stream.title}</h3>
                                  <p className="text-gray-600 mb-4">by {stream.host}</p>
                                  <div className="flex items-center justify-between mb-4">
                                    <span className="flex items-center gap-2">
                                      <Eye className="w-5 h-5 text-[#ff7e29]" />
                                      {stream.viewers} watching
                                    </span>
                                    <div className="flex gap-2">
                                      {stream.aiFlags > 0 && (
                                        <Badge variant="destructive">
                                          {stream.aiFlags} AI Flag{stream.aiFlags > 1 ? "s" : ""}
                                        </Badge>
                                      )}
                                      {stream.userReports > 0 && (
                                        <Badge variant="outline">
                                          {stream.userReports} Report{stream.userReports > 1 ? "s" : ""}
                                        </Badge>
                                      )}
                                    </div>
                                  </div>
                                  <div className="flex gap-3">
                                    <Button variant="outline" className="flex-1 bg-transparent">
                                      <Volume2 className="w-4 h-4 mr-2" />
                                      Mute Audio
                                    </Button>
                                    <Button variant="outline" className="flex-1 bg-transparent">
                                      <Pause className="w-4 h-4 mr-2" />
                                      Pause Stream
                                    </Button>
                                    <Button variant="destructive" className="flex-1">
                                      <Ban className="w-4 h-4 mr-2" />
                                      End Stream
                                    </Button>
                                  </div>
                                </div>
                              ))}
                          </div>
                        </div>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="flagged" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Flag className="w-5 h-5 text-[#ff7e29]" />
                    Flagged Content Queue
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {flaggedContent.map((item) => (
                      <div
                        key={item.id}
                        className={`border-l-4 ${
                          item.severity === "high"
                            ? "border-red-500"
                            : item.severity === "medium"
                              ? "border-yellow-500"
                              : "border-blue-500"
                        } bg-gray-50 p-4 rounded-r-lg`}
                      >
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-2">
                              <Badge
                                variant={item.type === "stream" ? "default" : "outline"}
                                className={item.type === "stream" ? "bg-red-500" : ""}
                              >
                                {item.type === "stream" ? "LIVE" : "VIDEO"}
                              </Badge>
                              <Badge
                                variant="outline"
                                className={
                                  item.severity === "high"
                                    ? "border-red-500 text-red-700"
                                    : item.severity === "medium"
                                      ? "border-yellow-500 text-yellow-700"
                                      : "border-blue-500 text-blue-700"
                                }
                              >
                                {item.severity.toUpperCase()}
                              </Badge>
                            </div>
                            <h4 className="font-semibold mb-1">{item.title}</h4>
                            <p className="text-sm text-gray-600 mb-1">by {item.host}</p>
                            <p className="text-sm text-gray-700 mb-2">
                              <AlertTriangle className="w-4 h-4 inline mr-1 text-[#ff7e29]" />
                              {item.reason}
                            </p>
                            <p className="text-xs text-gray-500">{item.timestamp}</p>
                          </div>
                          <div className="flex flex-col gap-2">
                            <Button size="sm" className="bg-green-600 hover:bg-green-700">
                              <CheckCircle className="w-4 h-4 mr-1" />
                              Clear
                            </Button>
                            <Button size="sm" variant="outline">
                              <Eye className="w-4 h-4 mr-1" />
                              Review
                            </Button>
                            <Button size="sm" variant="destructive">
                              <Ban className="w-4 h-4 mr-1" />
                              Remove
                            </Button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hosts" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Host Management</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {[
                      {
                        name: "Safari Kenya Tours",
                        streams: 45,
                        violations: 0,
                        rating: 4.9,
                        status: "verified",
                      },
                      { name: "Chef Amina", streams: 23, violations: 2, rating: 4.7, status: "warning" },
                      {
                        name: "Coastal Adventures",
                        streams: 67,
                        violations: 0,
                        rating: 4.8,
                        status: "verified",
                      },
                      { name: "Local Guide", streams: 12, violations: 5, rating: 3.2, status: "suspended" },
                    ].map((host, i) => (
                      <div key={i} className="flex items-center justify-between p-4 border rounded-lg">
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <h4 className="font-semibold">{host.name}</h4>
                            <Badge
                              variant={
                                host.status === "verified"
                                  ? "default"
                                  : host.status === "warning"
                                    ? "outline"
                                    : "destructive"
                              }
                              className={
                                host.status === "verified"
                                  ? "bg-green-600"
                                  : host.status === "warning"
                                    ? "border-yellow-500 text-yellow-700"
                                    : ""
                              }
                            >
                              {host.status}
                            </Badge>
                          </div>
                          <p className="text-sm text-gray-600">
                            {host.streams} streams • {host.violations} violations • {host.rating} ⭐
                          </p>
                        </div>
                        <div className="flex gap-2">
                          <Button variant="outline" size="sm">
                            View Details
                          </Button>
                          {host.status === "warning" && (
                            <Button size="sm" variant="destructive">
                              Suspend
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="settings" className="space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle>Moderation Settings</CardTitle>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">AI Content Moderation</h4>
                    <div className="space-y-2">
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Enable automatic content scanning</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Flag inappropriate language</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" defaultChecked className="rounded" />
                        <span className="text-sm">Detect explicit visual content</span>
                      </label>
                      <label className="flex items-center gap-2">
                        <input type="checkbox" className="rounded" />
                        <span className="text-sm">Auto-pause streams with high severity flags</span>
                      </label>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <h4 className="font-semibold mb-3">Strike System</h4>
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Configure actions based on violation count:</p>
                      <div className="bg-gray-50 p-3 rounded-lg text-sm space-y-1">
                        <p>• 1 strike: Warning notification</p>
                        <p>• 2 strikes: 24-hour suspension</p>
                        <p>• 3 strikes: Account permanent ban</p>
                      </div>
                    </div>
                  </div>

                  <div className="pt-6 border-t">
                    <Button className="bg-[#ff7e29] hover:bg-[#ff9548]">Save Settings</Button>
                  </div>
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}
