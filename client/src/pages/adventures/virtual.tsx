"use client"

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Play, 
  Lock, 
  VolumeX, 
  Users, 
  MessageSquare, 
  Clock, 
  Shield, 
  Share2,
  Send,
  Sparkles,
  Zap,
  Calendar,
  CreditCard,
  History,
  CheckCircle2,
  Crown
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VirtualToursPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isMuted, setIsMuted] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isPlaying && isPreviewMode && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isPreviewMode) {
      setIsPlaying(false);
      setShowPaywall(true);
    }
    return () => clearInterval(timer);
  }, [isPlaying, isPreviewMode, timeLeft]);

  const upcomingExperiences = [
    { title: "Amboseli Elephant Trail Live", date: "Tomorrow, 10:00 AM", price: "9.99", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80" },
    { title: "Tsavo West Bird Watching", date: "Jan 15, 2:00 PM", price: "9.99", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80" }
  ];

  const pastExperiences = [
    { title: "Great Migration Crossing", views: "15k", duration: "45m", image: "https://images.unsplash.com/photo-1523805081730-89d16279598e?auto=format&fit=crop&q=80" },
    { title: "Nairobi Rhino Sanctuary", views: "8k", duration: "30m", image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80" }
  ];

  return (
    <div className="min-h-screen bg-white text-zinc-900 selection:bg-primary selection:text-white">
      <Navbar />
      
      <main className="pt-28 pb-20 px-6 max-w-7xl mx-auto">
        <div className="mb-12">
          <Badge className="bg-orange-50 text-orange-600 border-orange-100 mb-4 px-4 py-1 rounded-full font-black tracking-widest uppercase text-[10px]">Live Experience</Badge>
          <h1 className="text-4xl md:text-6xl font-black tracking-tight text-gray-900 leading-none mb-4">Maasai Mara <br/><span className="text-orange-600 italic font-thin">Sunset Safari</span></h1>
          <p className="text-xl text-gray-500 font-medium max-w-2xl leading-relaxed">
            Experience the wild through our 4K cinematic live stream. Interact with local guides in real-time.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8 mb-24">
          {/* Cinematic Player */}
          <div className="lg:col-span-3">
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden bg-black shadow-2xl group border-[12px] border-gray-100">
              <div className="absolute inset-0 flex items-center justify-center">
                {!isPlaying ? (
                  <div className="text-center z-20">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsPlaying(true)}
                      className="w-24 h-24 rounded-full bg-orange-600 flex items-center justify-center shadow-2xl shadow-orange-600/20 mb-6"
                    >
                      <Play className="w-10 h-10 text-white fill-white ml-1" />
                    </motion.button>
                    <h3 className="text-2xl font-black text-white">Ready to explore?</h3>
                    <p className="text-gray-400 font-bold mt-2">Start your 2-minute free preview</p>
                  </div>
                ) : (
                  <div className="w-full h-full bg-zinc-900 animate-pulse flex items-center justify-center">
                    <p className="text-zinc-500 font-black tracking-widest uppercase italic">4K Live Stream Initializing...</p>
                  </div>
                )}
              </div>

              <AnimatePresence>
                {showPaywall && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-50 bg-black/90 backdrop-blur-xl flex items-center justify-center p-8 text-center"
                  >
                    <div className="max-w-md">
                      <div className="w-20 h-20 rounded-3xl bg-orange-600/20 flex items-center justify-center mx-auto mb-8 border border-orange-600/30">
                        <Lock className="w-10 h-10 text-orange-600" />
                      </div>
                      <h2 className="text-4xl font-black text-white mb-4 tracking-tight">Free Preview Ended</h2>
                      <p className="text-gray-400 font-bold mb-10 leading-relaxed">
                        Join our premium club or pay for this single session to unlock the full 4K experience.
                      </p>
                      <div className="grid gap-4">
                        <Button className="h-16 rounded-2xl bg-orange-600 hover:bg-orange-700 text-xl font-black shadow-xl shadow-orange-600/20 text-white border-none">
                          Subscribe $29/mo
                        </Button>
                        <Button variant="outline" onClick={() => setShowPaywall(false)} className="h-16 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-black text-xl text-white">
                          Pay Once $9.99
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="absolute top-8 left-8 flex gap-3 z-30">
                <Badge className="bg-red-500 text-white border-none px-4 py-1.5 rounded-full font-black animate-pulse">LIVE 4K</Badge>
                <Badge className="bg-black/50 backdrop-blur-md border-white/10 text-white px-4 py-1.5 rounded-full font-black">
                  <Users className="w-3 h-3 mr-2 inline" /> 1,243
                </Badge>
              </div>

              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between z-30">
                <div className="flex items-center gap-6">
                  <button onClick={() => setIsMuted(!isMuted)} className="w-12 h-12 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/70 transition-colors">
                    {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <VolumeX className="w-5 h-5 text-white" />}
                  </button>
                  {isPreviewMode && isPlaying && (
                    <div className="flex flex-col text-white">
                      <span className="text-[10px] font-black uppercase text-gray-400 tracking-[0.2em] mb-1">Preview Ends In</span>
                      <span className="text-xl font-black tabular-nums">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Sidebar Chat */}
          <div className="lg:col-span-1">
            <Card className="h-full bg-gray-50 border-none rounded-[2.5rem] flex flex-col overflow-hidden shadow-inner">
              <CardHeader className="p-6 border-b border-gray-100">
                <CardTitle className="text-lg font-black flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-orange-600" /> Live Chat
                </CardTitle>
              </CardHeader>
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {[
                  { user: "Sarah J.", msg: "The lions are waking up! 🦁" },
                  { user: "Mark R.", msg: "Stunning quality Peter!" },
                  { user: "Guide Peter", msg: "Moving to the river now...", isHost: true }
                ].map((chat, i) => (
                  <div key={i} className="space-y-1">
                    <p className={`text-[10px] font-black uppercase tracking-widest ${chat.isHost ? 'text-orange-600' : 'text-gray-400'}`}>
                      {chat.user} {chat.isHost && "• HOST"}
                    </p>
                    <p className="text-sm font-bold text-gray-700 leading-snug">{chat.msg}</p>
                  </div>
                ))}
              </div>
              <div className="p-6 bg-white">
                <div className="flex gap-2">
                  <Input placeholder="Say something..." className="h-12 rounded-xl border-gray-100 bg-gray-50 focus-visible:ring-orange-600" />
                  <Button size="icon" className="h-12 w-12 rounded-xl bg-orange-600 hover:bg-orange-700 text-white border-none shrink-0">
                    <Send className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Pricing & Options */}
        <div className="grid md:grid-cols-2 gap-12 mb-32 items-center">
          <div>
            <h2 className="text-4xl font-black mb-6">Choose Your Access</h2>
            <p className="text-xl text-gray-500 font-bold mb-10 leading-relaxed">
              Support local conservation and guides directly. All virtual tours fund park maintenance and education programs.
            </p>
            <div className="space-y-4">
              <Card className="p-6 rounded-[2rem] border-2 border-orange-600 bg-orange-50/30 flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-orange-600 flex items-center justify-center text-white">
                    <Crown className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg">Premium Membership</h4>
                    <p className="text-sm font-bold text-gray-500">Unlimited live & past tours</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black text-orange-600">$29</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">/ Month</p>
                </div>
              </Card>
              <Card className="p-6 rounded-[2rem] border border-gray-100 hover:border-gray-200 transition-colors flex items-center justify-between cursor-pointer">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-gray-100 flex items-center justify-center text-gray-400">
                    <CreditCard className="w-6 h-6" />
                  </div>
                  <div>
                    <h4 className="font-black text-lg">Pay Once</h4>
                    <p className="text-sm font-bold text-gray-500">Full access to this session</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-black">$9.99</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">Single Use</p>
                </div>
              </Card>
            </div>
          </div>
          <div className="bg-gray-50 p-10 rounded-[3rem] border border-gray-100">
            <h3 className="text-2xl font-black mb-8 flex items-center gap-3">
              <History className="text-orange-600" /> Past Experiences
            </h3>
            <div className="space-y-6">
              {pastExperiences.map((exp, i) => (
                <div key={i} className="flex gap-4 group cursor-pointer">
                  <div className="w-24 h-24 rounded-2xl overflow-hidden shrink-0 shadow-lg">
                    <img src={exp.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <h5 className="font-black text-lg group-hover:text-orange-600 transition-colors">{exp.title}</h5>
                    <div className="flex items-center gap-3 text-[10px] font-bold text-gray-400 uppercase tracking-widest mt-1">
                      <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {exp.views}</span>
                      <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {exp.duration}</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Upcoming Tours */}
        <div>
          <h2 className="text-4xl font-black mb-12">Upcoming Live Streams</h2>
          <div className="grid md:grid-cols-2 gap-8">
            {upcomingExperiences.map((exp, i) => (
              <Card key={i} className="overflow-hidden rounded-[2.5rem] border-none shadow-xl group cursor-pointer">
                <div className="relative aspect-video">
                  <img src={exp.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                  <div className="absolute bottom-8 left-8 right-8">
                    <Badge className="bg-orange-600 text-white border-none mb-3 font-black px-4 py-1 rounded-full uppercase text-[10px] tracking-widest">{exp.date}</Badge>
                    <h3 className="text-3xl font-black text-white">{exp.title}</h3>
                  </div>
                </div>
                <div className="p-8 bg-white flex items-center justify-between">
                  <div className="flex items-center gap-4 text-gray-500 font-bold">
                    <Calendar className="w-5 h-5 text-orange-600" /> Remind Me
                  </div>
                  <Button className="rounded-2xl bg-gray-900 text-white font-black hover:bg-gray-800 h-12 px-8 border-none">Reserve Spot ${exp.price}</Button>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
