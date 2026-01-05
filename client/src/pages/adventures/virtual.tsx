"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Navbar } from "@/components/layout/Navbar"
import { Footer } from "@/components/layout/Footer"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  Video, 
  MessageSquare, 
  Users, 
  Heart, 
  Share2, 
  Star, 
  CheckCircle2, 
  Play, 
  Clock,
  Radio,
  Send,
  Zap,
  Crown
} from "lucide-react"

export default function VirtualToursPage() {
  const [activeTab, setActiveTab] = useState("live")
  const [chatMessage, setChatMessage] = useState("")
  const [likes, setLikes] = useState(1243)
  const [hasLiked, setHasLiked] = useState(false)

  const liveExperience = {
    title: "Live Safari Drive: Sunset over Maasai Mara",
    host: "Guide David",
    viewers: 452,
    rating: 4.9,
    thumbnail: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80",
    description: "Join David for a golden hour safari. We're tracking a pride of lions near the Mara River.",
    isVerified: true
  }

  const subscriptions = [
    { 
      name: "Basic", 
      price: "9.99", 
      features: ["All Free Content", "Recorded Experiences", "HD Streaming"],
      icon: <Video className="w-5 h-5" />,
      color: "bg-blue-500/10 text-blue-500"
    },
    { 
      name: "Premium", 
      price: "19.99", 
      features: ["Unlimited Live Streams", "All Paid Content", "4K Quality", "Priority Support"],
      icon: <Zap className="w-5 h-5" />,
      popular: true,
      color: "bg-orange-500/10 text-orange-500"
    },
    { 
      name: "VIP", 
      price: "49.99", 
      features: ["Private Host Sessions", "Custom Requests", "Meet & Greet"],
      icon: <Crown className="w-5 h-5" />,
      color: "bg-purple-500/10 text-purple-500"
    }
  ]

  const onDemandTours = [
    { id: 1, title: "Karen Blixen Museum Tour", price: 12, rating: 4.8, duration: "45m", image: "https://images.unsplash.com/photo-1523805081446-99b256619ebf?auto=format&fit=crop&q=80" },
    { id: 2, title: "Nairobi City Highlights", price: 15, rating: 4.7, duration: "60m", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80" },
  ]

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />

      <main className="flex-1 pt-28 pb-16 px-4 md:px-6">
        <div className="max-w-7xl mx-auto">
          {/* Header Section */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
            <div>
              <h1 className="text-3xl font-extrabold text-primary flex items-center gap-2">
                <Video className="w-8 h-8" /> Virtual Experiences
              </h1>
              <p className="text-muted-foreground mt-1">Explore Kenya's beauty from anywhere in the world.</p>
            </div>
            <div className="flex items-center gap-2 bg-muted/50 p-1 rounded-full border">
              <Button 
                variant={activeTab === "live" ? "default" : "ghost"} 
                className="rounded-full h-9 px-4"
                onClick={() => setActiveTab("live")}
              >
                <Radio className="w-4 h-4 mr-2" /> Live Now
              </Button>
              <Button 
                variant={activeTab === "ondemand" ? "default" : "ghost"} 
                className="rounded-full h-9 px-4"
                onClick={() => setActiveTab("ondemand")}
              >
                <Play className="w-4 h-4 mr-2" /> On-Demand
              </Button>
            </div>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Video & Info */}
            <div className="lg:col-span-2 space-y-6">
              {/* Player */}
              <div className="aspect-video bg-black rounded-2xl overflow-hidden relative group border shadow-2xl">
                <img 
                  src={liveExperience.thumbnail} 
                  alt="Stream Thumbnail" 
                  className="w-full h-full object-cover opacity-60"
                />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-20 h-20 rounded-full bg-primary/90 flex items-center justify-center text-primary-foreground cursor-pointer hover:scale-110 transition-transform">
                    <Play className="w-8 h-8 fill-current ml-1" />
                  </div>
                </div>
                <div className="absolute top-4 left-4 flex gap-2">
                  <Badge variant="destructive" className="flex items-center gap-1 px-3 py-1">
                    <Radio className="w-3 h-3 animate-pulse" /> LIVE
                  </Badge>
                  <Badge variant="secondary" className="bg-black/50 text-white border-none backdrop-blur-md">
                    <Users className="w-3 h-3 mr-1" /> {liveExperience.viewers} watching
                  </Badge>
                </div>
              </div>

              {/* Interaction Bar */}
              <div className="flex flex-wrap justify-between items-center gap-4 bg-card border rounded-2xl p-6 shadow-sm">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center border border-primary/20">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="font-bold text-lg">{liveExperience.host}</h3>
                      {liveExperience.isVerified && <CheckCircle2 className="w-4 h-4 text-blue-500 fill-blue-500/10" />}
                    </div>
                    <p className="text-sm text-muted-foreground">Professional Safari Guide</p>
                  </div>
                  <Button variant="outline" size="sm" className="rounded-full ml-2">Follow</Button>
                </div>
                <div className="flex items-center gap-2">
                  <Button 
                    variant="ghost" 
                    size="icon" 
                    className={`rounded-full ${hasLiked ? 'text-primary' : ''}`}
                    onClick={() => {
                      setHasLiked(!hasLiked)
                      setLikes(prev => hasLiked ? prev - 1 : prev + 1)
                    }}
                  >
                    <Heart className={`w-6 h-6 ${hasLiked ? 'fill-current' : ''}`} />
                  </Button>
                  <span className="font-bold text-sm">{likes}</span>
                  <Button variant="ghost" size="icon" className="rounded-full ml-2">
                    <Share2 className="w-6 h-6" />
                  </Button>
                </div>
              </div>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-xl">{liveExperience.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {liveExperience.description}
                  </p>
                </CardContent>
              </Card>

              {/* On-Demand Section */}
              <div className="pt-6">
                <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                  <Play className="w-6 h-6 text-primary" /> Popular Recorded Tours
                </h2>
                <div className="grid sm:grid-cols-2 gap-6">
                  {onDemandTours.map(tour => (
                    <Card key={tour.id} className="overflow-hidden group cursor-pointer hover:shadow-lg transition-all border-none bg-card/50">
                      <div className="relative aspect-video">
                        <img src={tour.image} alt={tour.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                        <div className="absolute bottom-2 right-2 bg-black/70 text-white text-xs px-2 py-1 rounded flex items-center gap-1">
                          <Clock className="w-3 h-3" /> {tour.duration}
                        </div>
                      </div>
                      <CardContent className="p-4">
                        <h4 className="font-bold mb-2">{tour.title}</h4>
                        <div className="flex justify-between items-center">
                          <span className="text-primary font-bold">${tour.price}</span>
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="w-3 h-3 fill-primary text-primary" />
                            {tour.rating}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            </div>

            {/* Sidebar: Chat & Subscriptions */}
            <div className="space-y-8">
              {/* Live Chat */}
              <Card className="h-[500px] flex flex-col border-primary/10 shadow-xl overflow-hidden bg-card/80 backdrop-blur-md">
                <CardHeader className="py-4 border-b bg-muted/30">
                  <CardTitle className="text-lg flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-primary" /> Live Chat
                  </CardTitle>
                </CardHeader>
                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {[
                      { user: "Sarah J.", msg: "The lighting is beautiful today!", color: "text-orange-500" },
                      { user: "Mark Thompson", msg: "Wow, did you see that lioness?", color: "text-blue-500" },
                      { user: "KenyaExplorer", msg: "Any chance of seeing elephants?", color: "text-green-500" },
                      { user: "Guide David", msg: "Yes! We are heading towards the watering hole now.", isHost: true },
                    ].map((chat, i) => (
                      <div key={i} className="text-sm">
                        <span className={`font-bold mr-2 ${chat.isHost ? 'text-primary' : chat.color}`}>{chat.user}:</span>
                        <span className="text-foreground/90">{chat.msg}</span>
                      </div>
                    ))}
                  </div>
                </ScrollArea>
                <div className="p-4 border-t bg-muted/20">
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Type a message..." 
                      className="bg-background rounded-full"
                      value={chatMessage}
                      onChange={(e) => setChatMessage(e.target.value)}
                    />
                    <Button size="icon" className="rounded-full shrink-0">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              {/* Subscriptions */}
              <div className="space-y-4">
                <h2 className="text-xl font-bold px-2">Membership Plans</h2>
                {subscriptions.map((plan, i) => (
                  <Card key={i} className={`relative overflow-hidden border-2 transition-all hover:scale-[1.02] ${plan.popular ? 'border-primary shadow-lg shadow-primary/10' : 'border-border'}`}>
                    {plan.popular && (
                      <div className="absolute top-0 right-0 bg-primary text-primary-foreground text-[10px] font-bold px-3 py-1 rounded-bl-lg">
                        MOST POPULAR
                      </div>
                    )}
                    <CardContent className="p-6">
                      <div className="flex items-center gap-3 mb-4">
                        <div className={`p-2 rounded-lg ${plan.color}`}>
                          {plan.icon}
                        </div>
                        <div>
                          <h4 className="font-bold">{plan.name}</h4>
                          <div className="flex items-baseline gap-1">
                            <span className="text-2xl font-black">${plan.price}</span>
                            <span className="text-xs text-muted-foreground">/mo</span>
                          </div>
                        </div>
                      </div>
                      <ul className="space-y-2 mb-6">
                        {plan.features.map((f, j) => (
                          <li key={j} className="text-xs flex items-center gap-2 text-muted-foreground">
                            <CheckCircle2 className="w-3 h-3 text-primary" /> {f}
                          </li>
                        ))}
                      </ul>
                      <Button className="w-full rounded-full font-bold" variant={plan.popular ? "default" : "outline"}>
                        Choose Plan
                      </Button>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  )
}