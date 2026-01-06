"use client"

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Play, 
  Lock, 
  VolumeX, 
  CreditCard, 
  Users, 
  MessageSquare, 
  Clock, 
  Shield, 
  Share2,
  Send,
  Sparkles,
  Zap
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VirtualTour() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes free preview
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

  return (
    <div className="min-h-screen bg-[#050505] text-white selection:bg-primary selection:text-primary-foreground">
      <Navbar />
      
      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-8">
          
          {/* Main Stage */}
          <div className="lg:col-span-3 space-y-8">
            <div className="relative aspect-video rounded-[2.5rem] overflow-hidden bg-zinc-900 border border-white/5 shadow-2xl group">
              {/* Virtual Stream Content */}
              <div className="absolute inset-0 flex items-center justify-center">
                {!isPlaying ? (
                  <div className="text-center z-20">
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => setIsPlaying(true)}
                      className="w-24 h-24 rounded-full bg-primary flex items-center justify-center shadow-2xl shadow-primary/20 mb-6"
                    >
                      <Play className="w-10 h-10 text-white fill-white ml-1" />
                    </motion.button>
                    <h3 className="text-2xl font-black">Ready to explore?</h3>
                    <p className="text-zinc-400 font-bold mt-2">Start your 2-minute free preview</p>
                  </div>
                ) : (
                  <div className="w-full h-full bg-zinc-800 animate-pulse flex items-center justify-center">
                    <p className="text-zinc-500 font-black tracking-widest uppercase italic">Live Stream Initializing...</p>
                  </div>
                )}
              </div>

              {/* Overlays */}
              <AnimatePresence>
                {showPaywall && (
                  <motion.div 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="absolute inset-0 z-50 bg-black/80 backdrop-blur-xl flex items-center justify-center p-8 text-center"
                  >
                    <div className="max-w-md">
                      <div className="w-20 h-20 rounded-3xl bg-primary/20 flex items-center justify-center mx-auto mb-8 border border-primary/30">
                        <Lock className="w-10 h-10 text-primary" />
                      </div>
                      <h2 className="text-4xl font-black mb-4 tracking-tight">Free Preview Ended</h2>
                      <p className="text-zinc-400 font-bold mb-10 leading-relaxed">
                        Subscribe to Jambo Xpress Premium or pay for this single session to unlock the full 60-minute experience.
                      </p>
                      <div className="grid gap-4">
                        <Button className="h-16 rounded-2xl bg-primary hover:bg-primary/90 text-xl font-black shadow-xl shadow-primary/20">
                          Subscribe $29/mo
                        </Button>
                        <Button variant="outline" onClick={() => setShowPaywall(false)} className="h-16 rounded-2xl border-white/10 bg-white/5 hover:bg-white/10 font-black text-xl">
                          Pay Once $9.99
                        </Button>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Status Indicators */}
              <div className="absolute top-8 left-8 flex gap-3 z-30">
                <Badge className="bg-red-500 text-white border-none px-4 py-1.5 rounded-full font-black animate-pulse">LIVE</Badge>
                <Badge className="bg-black/50 backdrop-blur-md border-white/10 text-white px-4 py-1.5 rounded-full font-black">
                  <Users className="w-3 h-3 mr-2 inline" /> 1,243 watching
                </Badge>
              </div>

              {/* Controls */}
              <div className="absolute bottom-8 left-8 right-8 flex items-center justify-between z-30">
                <div className="flex items-center gap-6">
                  <button onClick={() => setIsMuted(!isMuted)} className="w-12 h-12 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/70 transition-colors">
                    {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <VolumeX className="w-5 h-5 text-white" />}
                  </button>
                  {isPreviewMode && (
                    <div className="flex flex-col">
                      <span className="text-[10px] font-black uppercase text-zinc-500 tracking-[0.2em] mb-1">Preview Ends In</span>
                      <span className="text-xl font-black tabular-nums">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                    </div>
                  )}
                </div>
                <div className="flex gap-3">
                  <button className="w-12 h-12 rounded-2xl bg-black/50 backdrop-blur-md border border-white/10 flex items-center justify-center hover:bg-black/70 transition-colors">
                    <Share2 className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <Badge variant="outline" className="text-primary border-primary/30 font-black uppercase tracking-widest text-[10px]">Maasai Mara National Reserve</Badge>
                  <span className="text-zinc-500 font-bold text-sm">Hosted by Peter K.</span>
                </div>
                <h1 className="text-4xl md:text-5xl font-black tracking-tight mb-4">Sunset Safari & Migration Watch</h1>
                <p className="text-xl text-zinc-400 font-bold max-w-2xl leading-relaxed">
                  Join us live from the heart of the Mara as we track the great migration and wait for the iconic African sunset.
                </p>
              </div>
              <div className="flex gap-4">
                <Card className="bg-zinc-900 border-white/5 rounded-3xl p-6 min-w-[160px]">
                  <p className="text-[10px] font-black text-zinc-500 uppercase tracking-widest mb-2">Host Share</p>
                  <p className="text-3xl font-black text-primary">75%</p>
                  <p className="text-[10px] font-bold text-zinc-500 mt-1">Directly to Local Guide</p>
                </Card>
              </div>
            </div>
          </div>

          {/* Sidebar: Live Chat */}
          <div className="lg:col-span-1 flex flex-col h-[700px] lg:h-auto">
            <Card className="flex-1 bg-zinc-900 border-white/5 rounded-[2.5rem] flex flex-col overflow-hidden shadow-2xl">
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <h3 className="font-black text-lg flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-primary" /> Live Chat
                </h3>
                <Badge variant="outline" className="border-white/10 text-zinc-500">Moderated</Badge>
              </div>
              
              <div className="flex-1 overflow-y-auto p-6 space-y-6">
                {[
                  { user: "Sarah J.", msg: "Unbelievable view! Can we see the lions closer?", color: "text-blue-400" },
                  { user: "Mark R.", msg: "How long until sunset? 🌅", color: "text-orange-400" },
                  { user: "Guide Peter", msg: "We're heading to the river crossing now, stay tuned!", color: "text-primary", isHost: true },
                  { user: "Elena V.", msg: "The audio is so clear, sounds like I'm right there!", color: "text-purple-400" },
                ].map((chat, i) => (
                  <div key={i} className="space-y-1">
                    <p className={`text-xs font-black uppercase tracking-widest ${chat.color}`}>
                      {chat.user} {chat.isHost && "• HOST"}
                    </p>
                    <p className="text-sm font-bold text-zinc-300 leading-snug">{chat.msg}</p>
                  </div>
                ))}
              </div>

              <div className="p-6 bg-black/30 border-t border-white/5">
                <div className="flex gap-3">
                  <Input 
                    placeholder="Type a message..." 
                    className="h-12 rounded-xl bg-zinc-800 border-none focus-visible:ring-primary font-bold placeholder:text-zinc-600" 
                  />
                  <Button size="icon" className="h-12 w-12 rounded-xl bg-primary hover:bg-primary/90 shrink-0">
                    <Send className="w-5 h-5" />
                  </Button>
                </div>
                <p className="text-[10px] text-zinc-600 font-bold mt-3 text-center">
                  Links and contact info are automatically blocked.
                </p>
              </div>
            </Card>
          </div>
        </div>

        {/* Features & Monetization Info */}
        <section className="mt-32 grid md:grid-cols-3 gap-12 border-t border-white/5 pt-20">
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
              <Sparkles className="w-8 h-8 text-orange-500" />
            </div>
            <h4 className="text-2xl font-black">Support Local Guides</h4>
            <p className="text-zinc-400 font-bold leading-relaxed">
              75% of your booking goes directly to the local guides and park conservation efforts.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-blue-500/10 border border-blue-500/20 flex items-center justify-center">
              <Zap className="w-8 h-8 text-blue-400" />
            </div>
            <h4 className="text-2xl font-black">Instant Access</h4>
            <p className="text-zinc-400 font-bold leading-relaxed">
              Unlock the full session instantly with M-Pesa, PayPal, or any major credit card.
            </p>
          </div>
          <div className="space-y-4">
            <div className="w-16 h-16 rounded-2xl bg-green-500/10 border border-green-100/20 flex items-center justify-center">
              <Shield className="w-8 h-8 text-green-500" />
            </div>
            <h4 className="text-2xl font-black">Safe Experience</h4>
            <p className="text-zinc-400 font-bold leading-relaxed">
              Moderated chat and secure payments ensure a premium environment for all travelers.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}
