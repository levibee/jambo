"use client"

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { 
  Play, 
  Lock, 
  Volume2, 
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
  Crown,
  Globe,
  Video,
  Heart,
  Star,
  Maximize2,
  Minimize2,
  Settings,
  Wifi,
  Camera,
  X
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

export default function VirtualToursPage() {
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isMuted, setIsMuted] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [viewerCount, setViewerCount] = useState(1243);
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

  const handleUnlock = (type: 'subscription' | 'one-time') => {
    setIsPreviewMode(false);
    setShowPaywall(false);
    setIsPlaying(true);
    toast({
      title: type === 'subscription' ? "Subscription Activated!" : "Access Granted!",
      description: "Enjoy the full safari experience",
    });
  };

  const handleRestartPreview = () => {
    setTimeLeft(120);
    setShowPaywall(false);
    setIsPlaying(true);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    document.addEventListener('keydown', handleEscape);
    return () => document.removeEventListener('keydown', handleEscape);
  }, [isFullscreen]);

  const upcomingExperiences = [
    { title: "Amboseli Elephant Trail Live", date: "Tomorrow, 10:00 AM", price: "9.99", image: "https://images.unsplash.com/photo-1547471080-7cc2caa01a7e?auto=format&fit=crop&q=80", viewers: 234 },
    { title: "Tsavo West Bird Watching", date: "Jan 15, 2:00 PM", price: "9.99", image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80", viewers: 156 },
    { title: "Samburu Night Safari", date: "Jan 18, 7:00 PM", price: "14.99", image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80", viewers: 312 }
  ];

  const pastExperiences = [
    { title: "Great Migration Crossing", views: "15k", duration: "45m", rating: 4.9, image: "https://images.unsplash.com/photo-1523805081730-89d16279598e?auto=format&fit=crop&q=80" },
    { title: "Nairobi Rhino Sanctuary", views: "8k", duration: "30m", rating: 4.8, image: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80" },
    { title: "Lake Nakuru Flamingo Watch", views: "12k", duration: "35m", rating: 4.7, image: "https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&q=80" }
  ];

  const liveStats = [
    { icon: Users, label: "Viewers", value: viewerCount.toLocaleString(), color: "text-blue-500" },
    { icon: Globe, label: "Countries", value: "42", color: "text-green-500" },
    { icon: Heart, label: "Reactions", value: "2.4k", color: "text-red-500" },
    { icon: Share2, label: "Shares", value: "156", color: "text-purple-500" }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-900 to-gray-950 text-white selection:bg-orange-500 selection:text-white">
      <Navbar />
      
      <main className="pt-28 pb-20">
        <div className="relative mb-8 px-6">
          <div className="absolute inset-0 bg-gradient-to-r from-orange-600/20 via-transparent to-orange-600/10 blur-3xl pointer-events-none" />
          
          <div className="max-w-7xl mx-auto relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-12"
            >
              <Badge className="bg-red-500/20 text-red-400 border-red-500/30 mb-6 px-6 py-2 rounded-full font-black tracking-widest uppercase text-xs animate-pulse">
                <Wifi className="w-3 h-3 mr-2 inline animate-pulse" /> Live Now
              </Badge>
              <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-black tracking-tight leading-none mb-6">
                <span className="bg-gradient-to-r from-white via-orange-200 to-orange-400 bg-clip-text text-transparent">Maasai Mara</span>
                <br />
                <span className="text-orange-500 font-thin italic">Sunset Safari</span>
              </h1>
              <p className="text-xl text-gray-400 font-medium max-w-2xl mx-auto leading-relaxed">
                Experience the wild through our cinematic 4K live stream. Interact with expert guides in real-time as the African sun sets over the savanna.
              </p>
            </motion.div>

            <div className="grid lg:grid-cols-4 gap-4 mb-8">
              {liveStats.map((stat, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white/5 backdrop-blur-xl rounded-2xl p-4 border border-white/10 flex items-center gap-4"
                >
                  <div className={`w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center ${stat.color}`}>
                    <stat.icon className="w-6 h-6" />
                  </div>
                  <div>
                    <p className="text-2xl font-black">{stat.value}</p>
                    <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">{stat.label}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        <div className="px-6 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-4 gap-6 mb-16">
            <motion.div 
              className="lg:col-span-3"
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5 }}
            >
      <div className={`relative rounded-[2rem] overflow-hidden bg-black shadow-2xl shadow-orange-500/10 group border border-white/10 ${isFullscreen ? 'fixed inset-0 z-[100] m-0 rounded-none' : 'aspect-video'}`}>
        <div className="absolute inset-0 bg-black">
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80')] bg-cover bg-center">
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-black/40" />
          </div>
        </div>

                <div className="absolute inset-0 flex items-center justify-center">
                  {!isPlaying ? (
                    <motion.div 
                      className="text-center z-20"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsPlaying(true)}
                        className="w-28 h-28 rounded-full bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-orange-500/40 mb-8 mx-auto ring-4 ring-white/20 ring-offset-4 ring-offset-black/50"
                      >
                        <Play className="w-12 h-12 text-white fill-white ml-2" />
                      </motion.button>
                      <h3 className="text-3xl font-black text-white mb-2">Ready to explore?</h3>
                      <p className="text-gray-400 font-bold">Start your 2-minute free preview</p>
                      <div className="flex items-center justify-center gap-6 mt-8">
                        <Badge className="bg-white/10 border-white/20 text-white px-4 py-2 rounded-full">
                          <Camera className="w-4 h-4 mr-2" /> 4K Ultra HD
                        </Badge>
                        <Badge className="bg-white/10 border-white/20 text-white px-4 py-2 rounded-full">
                          <Volume2 className="w-4 h-4 mr-2" /> Spatial Audio
                        </Badge>
                      </div>
                    </motion.div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-20 h-20 border-4 border-orange-500/30 border-t-orange-500 rounded-full animate-spin mb-6 mx-auto" />
                        <p className="text-gray-400 font-black tracking-widest uppercase text-sm">Connecting to Safari...</p>
                      </div>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {showPaywall && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-8 text-center"
                    >
                      <div className="max-w-lg">
                        <motion.div 
                          className="w-24 h-24 rounded-[2rem] bg-gradient-to-br from-orange-500/20 to-orange-600/20 flex items-center justify-center mx-auto mb-8 border border-orange-500/30"
                          animate={{ scale: [1, 1.05, 1] }}
                          transition={{ repeat: Infinity, duration: 2 }}
                        >
                          <Lock className="w-12 h-12 text-orange-500" />
                        </motion.div>
                        <h2 className="text-4xl md:text-5xl font-black text-white mb-6 tracking-tight">Preview Complete</h2>
                        <p className="text-gray-400 font-bold mb-10 leading-relaxed text-lg">
                          Unlock unlimited access to all live safaris, past recordings, and exclusive behind-the-scenes content.
                        </p>
                        <div className="grid gap-4">
                          <Button 
                            onClick={() => handleUnlock('subscription')}
                            className="h-16 rounded-2xl bg-gradient-to-r from-orange-500 to-orange-600 hover:from-orange-600 hover:to-orange-700 text-xl font-black shadow-xl shadow-orange-500/30 text-white border-none"
                          >
                            <Crown className="w-5 h-5 mr-2" /> Subscribe $29/mo
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => handleUnlock('one-time')} 
                            className="h-16 rounded-2xl border-white/20 bg-white/5 hover:bg-white/10 font-black text-xl text-white"
                          >
                            <CreditCard className="w-5 h-5 mr-2" /> Pay Once $9.99
                          </Button>
                        </div>
                        <button 
                          onClick={handleRestartPreview}
                          className="text-gray-500 text-sm mt-6 font-medium hover:text-gray-300 transition-colors"
                        >
                          Restart 2-minute preview instead
                        </button>
                        <p className="text-gray-600 text-xs mt-2 font-medium">7-day money-back guarantee</p>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="absolute top-6 left-6 right-6 flex justify-between z-30">
                  <div className="flex gap-3">
                    <Badge className="bg-red-500 text-white border-none px-4 py-2 rounded-full font-black text-xs tracking-widest shadow-lg shadow-red-500/30">
                      <span className="w-2 h-2 bg-white rounded-full mr-2 inline-block animate-pulse" />
                      LIVE 4K
                    </Badge>
                    <Badge className="bg-black/60 backdrop-blur-xl border-white/10 text-white px-4 py-2 rounded-full font-bold">
                      <Users className="w-4 h-4 mr-2 inline" /> {viewerCount.toLocaleString()}
                    </Badge>
                  </div>
                  <div className="flex gap-2">
                    <button 
                      className="w-10 h-10 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors"
                      data-testid="button-like"
                    >
                      <Heart className="w-5 h-5 text-white" />
                    </button>
                    <button 
                      className="w-10 h-10 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors"
                      data-testid="button-share"
                    >
                      <Share2 className="w-5 h-5 text-white" />
                    </button>
                    {isFullscreen && (
                      <button 
                        onClick={() => setIsFullscreen(false)}
                        className="w-10 h-10 rounded-xl bg-red-500/80 backdrop-blur-xl border border-red-400/50 flex items-center justify-center hover:bg-red-500 transition-colors"
                        data-testid="button-exit-fullscreen"
                      >
                        <X className="w-5 h-5 text-white" />
                      </button>
                    )}
                  </div>
                </div>

                <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between z-30">
                  <div className="flex items-center gap-4">
                    <button onClick={() => setIsMuted(!isMuted)} className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors">
                      {isMuted ? <VolumeX className="w-5 h-5 text-red-400" /> : <Volume2 className="w-5 h-5 text-white" />}
                    </button>
                    {isPreviewMode && isPlaying && (
                      <div className="bg-black/60 backdrop-blur-xl rounded-xl px-4 py-2 border border-white/10">
                        <span className="text-[10px] font-black uppercase text-orange-400 tracking-widest block">Preview</span>
                        <span className="text-2xl font-black tabular-nums text-white">{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                      </div>
                    )}
                  </div>
                  <div className="flex gap-2">
                    <button className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors">
                      <Settings className="w-5 h-5 text-white" />
                    </button>
                    <button 
                      onClick={() => setIsFullscreen(!isFullscreen)}
                      className="w-12 h-12 rounded-xl bg-black/60 backdrop-blur-xl border border-white/10 flex items-center justify-center hover:bg-black/80 transition-colors"
                      data-testid="button-fullscreen"
                    >
                      {isFullscreen ? <Minimize2 className="w-5 h-5 text-white" /> : <Maximize2 className="w-5 h-5 text-white" />}
                    </button>
                  </div>
                </div>

                <div className="absolute bottom-0 left-0 right-0 h-1 bg-white/10">
                  <div className="h-full bg-gradient-to-r from-orange-500 to-orange-600 w-1/3 animate-pulse" />
                </div>
              </div>
            </motion.div>

            <motion.div 
              className="lg:col-span-1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="h-full bg-gradient-to-b from-white/5 to-white/[0.02] border-white/10 rounded-[2rem] flex flex-col overflow-hidden backdrop-blur-xl">
                <CardHeader className="p-5 border-b border-white/10 bg-white/5">
                  <CardTitle className="text-base font-black flex items-center gap-3 text-white">
                    <div className="w-10 h-10 rounded-xl bg-orange-500/20 flex items-center justify-center">
                      <MessageSquare className="w-5 h-5 text-orange-500" />
                    </div>
                    Live Chat
                    <Badge className="ml-auto bg-green-500/20 text-green-400 border-green-500/30 text-[10px]">Active</Badge>
                  </CardTitle>
                </CardHeader>
                <div className="flex-1 overflow-y-auto p-5 space-y-5">
                  {[
                    { user: "Sarah J.", msg: "The lions are waking up! Amazing!", avatar: "S", color: "bg-pink-500" },
                    { user: "Mark R.", msg: "Best quality I've ever seen", avatar: "M", color: "bg-blue-500" },
                    { user: "Guide Peter", msg: "Moving towards the river now, watch for hippos!", isHost: true, avatar: "P", color: "bg-orange-500" },
                    { user: "Emma L.", msg: "This is incredible!", avatar: "E", color: "bg-purple-500" },
                  ].map((chat, i) => (
                    <motion.div 
                      key={i} 
                      className={`flex gap-3 ${chat.isHost ? 'bg-orange-500/10 -mx-5 px-5 py-3 border-l-2 border-orange-500' : ''}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className={`w-8 h-8 rounded-full ${chat.color} flex items-center justify-center text-white text-xs font-black shrink-0`}>
                        {chat.avatar}
                      </div>
                      <div>
                        <div className={`text-xs font-black uppercase tracking-widest mb-1 ${chat.isHost ? 'text-orange-400' : 'text-gray-500'}`}>
                          {chat.user} {chat.isHost && <Badge className="ml-2 bg-orange-500/20 text-orange-400 border-none text-[8px] px-2">HOST</Badge>}
                        </div>
                        <p className="text-sm font-medium text-gray-300 leading-relaxed">{chat.msg}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-4 bg-white/5 border-t border-white/10">
                  <div className="flex gap-2">
                    <Input placeholder="Say something..." className="h-12 rounded-xl bg-white/5 border-white/10 text-white placeholder:text-gray-500 focus-visible:ring-orange-500" />
                    <Button size="icon" className="h-12 w-12 rounded-xl bg-orange-500 hover:bg-orange-600 text-white border-none shrink-0">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl font-black mb-8 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-orange-500/20 flex items-center justify-center">
                  <Crown className="w-6 h-6 text-orange-500" />
                </div>
                Choose Your Access
              </h2>
              <div className="space-y-4">
                <Card className="p-6 rounded-[1.5rem] border-2 border-orange-500 bg-gradient-to-r from-orange-500/10 to-transparent hover:from-orange-500/20 transition-all cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-orange-500 flex items-center justify-center text-white shadow-lg shadow-orange-500/30">
                        <Crown className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="font-black text-xl text-white">Premium Membership</h4>
                        <p className="text-sm font-bold text-gray-400">Unlimited live & past tours</p>
                        <div className="flex gap-2 mt-2">
                          <Badge className="bg-white/10 border-white/10 text-gray-300 text-[10px]">Exclusive Content</Badge>
                          <Badge className="bg-white/10 border-white/10 text-gray-300 text-[10px]">Priority Chat</Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black text-orange-500">$29</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">/ Month</p>
                    </div>
                  </div>
                </Card>
                <Card className="p-6 rounded-[1.5rem] border border-white/10 bg-white/5 hover:bg-white/10 hover:border-white/20 transition-all cursor-pointer group">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-gray-400">
                        <CreditCard className="w-7 h-7" />
                      </div>
                      <div>
                        <h4 className="font-black text-xl text-white">Pay Per Session</h4>
                        <p className="text-sm font-bold text-gray-400">Full access to this stream</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-3xl font-black text-white">$9.99</p>
                      <p className="text-[10px] font-black uppercase tracking-widest text-gray-500">One Time</p>
                    </div>
                  </div>
                </Card>
              </div>
              <p className="text-center text-gray-600 text-sm mt-6 font-medium">
                All proceeds support local conservation and wildlife education programs
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
            >
              <h3 className="text-3xl font-black mb-8 flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-purple-500/20 flex items-center justify-center">
                  <History className="w-6 h-6 text-purple-500" />
                </div>
                Watch Again
              </h3>
              <div className="space-y-4">
                {pastExperiences.map((exp, i) => (
                  <motion.div 
                    key={i} 
                    className="flex gap-4 group cursor-pointer p-3 rounded-2xl hover:bg-white/5 transition-all"
                    whileHover={{ x: 4 }}
                  >
                    <div className="w-28 h-20 rounded-xl overflow-hidden shrink-0 relative">
                      <img src={exp.image} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                      <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <Play className="w-8 h-8 text-white fill-white" />
                      </div>
                    </div>
                    <div className="flex flex-col justify-center flex-1">
                      <h5 className="font-black text-lg text-white group-hover:text-orange-400 transition-colors">{exp.title}</h5>
                      <div className="flex items-center gap-4 text-xs font-bold text-gray-500 mt-1">
                        <span className="flex items-center gap-1"><Users className="w-3 h-3" /> {exp.views}</span>
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {exp.duration}</span>
                        <span className="flex items-center gap-1 text-yellow-500"><Star className="w-3 h-3 fill-yellow-500" /> {exp.rating}</span>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-3xl font-black flex items-center gap-3">
                <div className="w-12 h-12 rounded-xl bg-green-500/20 flex items-center justify-center">
                  <Calendar className="w-6 h-6 text-green-500" />
                </div>
                Upcoming Live Streams
              </h2>
              <Button variant="ghost" className="text-orange-400 font-bold hover:text-orange-300">
                View All
              </Button>
            </div>
            <div className="grid md:grid-cols-3 gap-6">
              {upcomingExperiences.map((exp, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Card className="overflow-hidden rounded-[1.5rem] border-white/10 bg-white/5 hover:bg-white/10 transition-all group cursor-pointer backdrop-blur-xl">
                    <div className="relative aspect-video">
                      <img src={exp.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                      <Badge className="absolute top-4 left-4 bg-white/20 backdrop-blur-xl text-white border-white/20 font-bold">
                        <Calendar className="w-3 h-3 mr-1" /> {exp.date}
                      </Badge>
                      <Badge className="absolute top-4 right-4 bg-blue-500/80 text-white border-none font-bold">
                        <Users className="w-3 h-3 mr-1" /> {exp.viewers} interested
                      </Badge>
                      <div className="absolute bottom-4 left-4 right-4">
                        <h3 className="text-xl font-black text-white">{exp.title}</h3>
                      </div>
                    </div>
                    <div className="p-5 flex items-center justify-between">
                      <Button variant="ghost" className="text-gray-400 hover:text-orange-400 font-bold">
                        <Calendar className="w-4 h-4 mr-2" /> Remind Me
                      </Button>
                      <Button className="rounded-xl bg-orange-500 hover:bg-orange-600 text-white font-black border-none">
                        Reserve ${exp.price}
                      </Button>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
