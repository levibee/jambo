"use client"

import { CardHeader } from "@/components/ui/card"

import { useState } from "react"
import { motion } from "framer-motion"
import Navbar from "@/components/navbar"
import Footer from "@/components/footer"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs"
import { Radio, Eye, Star, Clock, Users, MessageCircle, Heart, Share2, Send } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function VirtualExperiencePage() {
  const [isLiked, setIsLiked] = useState(false)
  const [chatMessage, setChatMessage] = useState("")

  const experience = {
    id: 1,
    title: "Live Safari Drive Through Maasai Mara",
    host: "Safari Kenya Tours",
    hostAvatar: "/safari-guide.jpg",
    isLive: true,
    viewers: 234,
    price: 15,
    rating: 4.9,
    reviews: 156,
    duration: "2 hrs",
    category: "Wildlife",
    description:
      "Join us for an exciting live safari through the world-famous Maasai Mara! Experience the thrill of spotting lions, elephants, giraffes, and more in their natural habitat. Our expert guide will answer your questions in real-time via live chat.",
  }

  const chatMessages = [
    { user: "John", message: "Wow! Did you see that lion?", time: "2m ago" },
    { user: "Sarah", message: "This is amazing! Thank you for sharing!", time: "3m ago" },
    { user: "Mike", message: "How close are you to the animals?", time: "5m ago" },
    { user: experience.host, message: "We're about 20 meters away, safe distance!", time: "5m ago" },
  ]

  return (
    <div className="min-h-screen bg-background">
      <Navbar />

      <div className="pt-32 pb-16 px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2 space-y-6">
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
                <Card className="overflow-hidden">
                  <div className="relative bg-gray-900 aspect-video flex items-center justify-center">
                    {experience.isLive && (
                      <div className="absolute top-4 left-4 bg-red-500 text-white px-4 py-2 rounded-full text-sm font-bold flex items-center gap-2 animate-pulse z-10">
                        <Radio className="w-4 h-4" />
                        LIVE NOW
                      </div>
                    )}
                    <div className="absolute top-4 right-4 flex items-center gap-2 bg-black/50 backdrop-blur-sm text-white px-3 py-2 rounded-full text-sm z-10">
                      <Eye className="w-4 h-4" />
                      {experience.viewers} watching
                    </div>
                    <div className="text-white text-center">
                      <Eye className="w-16 h-16 mx-auto mb-4 opacity-50" />
                      <p className="text-lg opacity-75">Live Stream Player</p>
                      <p className="text-sm opacity-50">Stream will appear here</p>
                    </div>
                  </div>
                </Card>
              </motion.div>

              <Card>
                <CardContent className="p-6 space-y-4">
                  <div>
                    <div className="flex items-start justify-between mb-2">
                      <h1 className="text-2xl font-bold">{experience.title}</h1>
                      <div className="flex gap-2">
                        <Button
                          variant="outline"
                          size="icon"
                          onClick={() => setIsLiked(!isLiked)}
                          className={isLiked ? "text-red-500" : ""}
                        >
                          <Heart className={`w-5 h-5 ${isLiked ? "fill-current" : ""}`} />
                        </Button>
                        <Button variant="outline" size="icon">
                          <Share2 className="w-5 h-5" />
                        </Button>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 text-sm text-gray-600 mb-4">
                      <Badge className="bg-[#ff7e29]">{experience.category}</Badge>
                      <span className="flex items-center gap-1">
                        <Star className="w-4 h-4 fill-[#ff7e29] text-[#ff7e29]" />
                        {experience.rating} ({experience.reviews} reviews)
                      </span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-4 h-4" />
                        {experience.duration}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 py-4 border-y">
                    <img
                      src={experience.hostAvatar || "/placeholder.svg"}
                      alt={experience.host}
                      className="w-12 h-12 rounded-full"
                    />
                    <div className="flex-1">
                      <p className="font-semibold">{experience.host}</p>
                      <p className="text-sm text-gray-600">Verified Host</p>
                    </div>
                    <Button variant="outline">Follow</Button>
                  </div>

                  <div>
                    <h3 className="font-semibold mb-2">About This Experience</h3>
                    <p className="text-gray-700">{experience.description}</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <Tabs defaultValue="reviews">
                    <TabsList className="w-full grid grid-cols-2">
                      <TabsTrigger
                        value="reviews"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        Reviews
                      </TabsTrigger>
                      <TabsTrigger
                        value="similar"
                        className="data-[state=active]:bg-[#ff7e29] data-[state=active]:text-white"
                      >
                        Similar Experiences
                      </TabsTrigger>
                    </TabsList>

                    <TabsContent value="reviews" className="space-y-4 mt-6">
                      {[
                        {
                          user: "Emily R.",
                          rating: 5,
                          comment: "Absolutely incredible! Felt like I was right there in the safari.",
                          date: "2 days ago",
                        },
                        {
                          user: "David M.",
                          rating: 5,
                          comment: "The host was very knowledgeable and answered all my questions.",
                          date: "1 week ago",
                        },
                        {
                          user: "Lisa K.",
                          rating: 4,
                          comment: "Great experience, would love to see more animals next time!",
                          date: "2 weeks ago",
                        },
                      ].map((review, i) => (
                        <div key={i} className="border-b pb-4 last:border-0">
                          <div className="flex items-center gap-2 mb-2">
                            <div className="w-10 h-10 bg-gray-200 rounded-full"></div>
                            <div>
                              <p className="font-semibold text-sm">{review.user}</p>
                              <div className="flex items-center gap-1">
                                {Array.from({ length: review.rating }).map((_, j) => (
                                  <Star key={j} className="w-3 h-3 fill-[#ff7e29] text-[#ff7e29]" />
                                ))}
                                <span className="text-xs text-gray-500 ml-2">{review.date}</span>
                              </div>
                            </div>
                          </div>
                          <p className="text-sm text-gray-700">{review.comment}</p>
                        </div>
                      ))}
                    </TabsContent>

                    <TabsContent value="similar" className="space-y-4 mt-6">
                      {[
                        {
                          title: "Live Elephant Sanctuary Visit",
                          host: "Wildlife Kenya",
                          price: 12,
                          rating: 4.8,
                        },
                        { title: "Virtual Giraffe Feeding", host: "Safari Tours", price: 8, rating: 4.9 },
                      ].map((exp, i) => (
                        <div key={i} className="flex items-center gap-4 p-3 border rounded-lg hover:bg-gray-50">
                          <div className="w-24 h-16 bg-gray-200 rounded"></div>
                          <div className="flex-1">
                            <h4 className="font-semibold text-sm">{exp.title}</h4>
                            <p className="text-xs text-gray-600">by {exp.host}</p>
                            <div className="flex items-center gap-2 mt-1">
                              <span className="text-sm font-bold text-[#ff7e29]">${exp.price}</span>
                              <span className="text-xs flex items-center gap-1">
                                <Star className="w-3 h-3 fill-[#ff7e29] text-[#ff7e29]" />
                                {exp.rating}
                              </span>
                            </div>
                          </div>
                          <Button size="sm" variant="outline">
                            View
                          </Button>
                        </div>
                      ))}
                    </TabsContent>
                  </Tabs>
                </CardContent>
              </Card>
            </div>

            <div className="space-y-6">
              <Card className="sticky top-24">
                <CardContent className="p-6 space-y-4">
                  <div>
                    <p className="text-sm text-gray-600 mb-1">Price</p>
                    <p className="text-3xl font-bold text-[#ff7e29]">${experience.price}</p>
                  </div>
                  <Button className="w-full bg-[#ff7e29] hover:bg-[#ff9548] text-white py-6 text-lg">
                    {experience.isLive ? "Join Live Stream" : "Watch Now"}
                  </Button>
                  <div className="text-center text-sm text-gray-600">
                    <p>Or get this with a Premium subscription</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="border-b">
                  <div className="flex items-center justify-between">
                    <h3 className="font-semibold flex items-center gap-2">
                      <MessageCircle className="w-5 h-5 text-[#ff7e29]" />
                      Live Chat
                    </h3>
                    <span className="text-sm text-gray-600 flex items-center gap-1">
                      <Users className="w-4 h-4" />
                      {experience.viewers}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="p-0">
                  <div className="h-96 overflow-y-auto p-4 space-y-3 bg-gray-50">
                    {chatMessages.map((msg, i) => (
                      <div key={i} className="bg-white p-3 rounded-lg shadow-sm">
                        <div className="flex items-center justify-between mb-1">
                          <span className="font-semibold text-sm">{msg.user}</span>
                          <span className="text-xs text-gray-500">{msg.time}</span>
                        </div>
                        <p className="text-sm text-gray-700">{msg.message}</p>
                      </div>
                    ))}
                  </div>
                  <div className="p-4 border-t bg-white">
                    <div className="flex gap-2">
                      <Input
                        placeholder="Type a message..."
                        value={chatMessage}
                        onChange={(e) => setChatMessage(e.target.value)}
                        onKeyPress={(e) => {
                          if (e.key === "Enter") {
                            setChatMessage("")
                          }
                        }}
                      />
                      <Button size="icon" className="bg-[#ff7e29] hover:bg-[#ff9548]">
                        <Send className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  )
}
