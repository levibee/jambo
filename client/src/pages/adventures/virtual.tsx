"use client"

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "wouter";
import { useQuery } from "@tanstack/react-query";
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
  Share2,
  Send,
  Calendar,
  CreditCard,
  History,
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
  X,
  ThumbsUp,
  ThumbsDown,
  MoreHorizontal,
  Bell,
  ChevronRight,
  Pause
} from "lucide-react";
import { useToast } from "@/hooks/use-toast";

interface SubscriptionStatus {
  subscriptionStatus: string;
  accessLevel: string;
  subscriptionExpiresAt: string | null;
  isActive: boolean;
}

export default function VirtualToursPage() {
  const [, setLocation] = useLocation();
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPreviewMode, setIsPreviewMode] = useState(true);
  const [timeLeft, setTimeLeft] = useState(120);
  const [isMuted, setIsMuted] = useState(true);
  const [showPaywall, setShowPaywall] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isTheaterMode, setIsTheaterMode] = useState(false);
  const [viewerCount, setViewerCount] = useState(1243);
  const [showControls, setShowControls] = useState(true);
  const videoContainerRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  // Check subscription status for access control
  const { data: subscriptionData } = useQuery<SubscriptionStatus>({
    queryKey: ['/api/stripe/subscription-status'],
  });

  // Determine if user has subscription access
  const hasSubscription = subscriptionData?.isActive && 
    (subscriptionData?.accessLevel === 'premium' || subscriptionData?.accessLevel === 'basic');

  // Auto-set preview mode based on subscription
  useEffect(() => {
    if (hasSubscription) {
      setIsPreviewMode(false);
    }
  }, [hasSubscription]);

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
    if (type === 'subscription') {
      // Redirect to pricing page for subscription
      setLocation('/pricing');
    } else {
      // For one-time purchase, could implement one-time payment here
      // For now, redirect to pricing as well
      setLocation('/pricing');
    }
  };

  const handleRestartPreview = () => {
    setTimeLeft(120);
    setShowPaywall(false);
    setIsPlaying(true);
  };

  const toggleFullscreen = async () => {
    if (!videoContainerRef.current) return;
    
    try {
      if (!document.fullscreenElement) {
        await videoContainerRef.current.requestFullscreen();
        setIsFullscreen(true);
      } else {
        await document.exitFullscreen();
        setIsFullscreen(false);
      }
    } catch (err) {
      console.error("Fullscreen error:", err);
    }
  };

  useEffect(() => {
    const handleFullscreenChange = () => {
      setIsFullscreen(!!document.fullscreenElement);
    };
    document.addEventListener('fullscreenchange', handleFullscreenChange);
    return () => document.removeEventListener('fullscreenchange', handleFullscreenChange);
  }, []);

  useEffect(() => {
    const interval = setInterval(() => {
      setViewerCount(prev => prev + Math.floor(Math.random() * 5) - 2);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    let timeout: NodeJS.Timeout;
    const handleMouseMove = () => {
      setShowControls(true);
      clearTimeout(timeout);
      timeout = setTimeout(() => {
        if (isPlaying) setShowControls(false);
      }, 3000);
    };
    
    if (videoContainerRef.current) {
      videoContainerRef.current.addEventListener('mousemove', handleMouseMove);
    }
    return () => {
      if (videoContainerRef.current) {
        videoContainerRef.current.removeEventListener('mousemove', handleMouseMove);
      }
      clearTimeout(timeout);
    };
  }, [isPlaying]);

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
    { icon: Users, label: "Watching", value: viewerCount.toLocaleString(), color: "text-red-500" },
    { icon: Globe, label: "Countries", value: "42", color: "text-blue-500" },
    { icon: Heart, label: "Likes", value: "2.4k", color: "text-pink-500" },
    { icon: Share2, label: "Shares", value: "156", color: "text-green-500" }
  ];

  return (
    <div className="min-h-screen bg-white dark:bg-gray-950">
      <Navbar />
      
      <main className={`pt-20 ${isTheaterMode ? 'bg-black' : ''}`}>
        <div className={`${isTheaterMode ? 'max-w-full px-0' : 'max-w-7xl mx-auto px-4 lg:px-6'}`}>
          <div className={`grid ${isTheaterMode ? 'grid-cols-1' : 'lg:grid-cols-3'} gap-6 pt-4`}>
            <div className={`${isTheaterMode ? 'col-span-1' : 'lg:col-span-2'}`}>
              <div 
                ref={videoContainerRef}
                className={`relative rounded-xl overflow-hidden bg-black group ${isTheaterMode ? 'aspect-[21/9]' : 'aspect-video'} ${isFullscreen ? 'rounded-none' : ''}`}
                onMouseEnter={() => setShowControls(true)}
              >
                <div className="absolute inset-0 bg-black">
                  <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80')] bg-cover bg-center">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
                  </div>
                </div>

                <div className="absolute inset-0 flex items-center justify-center z-10">
                  {!isPlaying ? (
                    <motion.div 
                      className="text-center"
                      initial={{ scale: 0.9, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                    >
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={() => setIsPlaying(true)}
                        className="w-20 h-20 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-2xl mb-4 mx-auto transition-colors"
                        data-testid="button-play"
                      >
                        <Play className="w-8 h-8 text-black fill-black ml-1" />
                      </motion.button>
                      <p className="text-white font-medium text-sm">Click to start 2-min preview</p>
                    </motion.div>
                  ) : (
                    <div className="w-full h-full flex items-center justify-center">
                      <div className="text-center">
                        <div className="w-16 h-16 border-4 border-white/30 border-t-white rounded-full animate-spin mb-4 mx-auto" />
                        <p className="text-white/80 font-medium text-sm">Connecting to live stream...</p>
                      </div>
                    </div>
                  )}
                </div>

                <AnimatePresence>
                  {showPaywall && (
                    <motion.div 
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="absolute inset-0 z-50 bg-black/95 backdrop-blur-xl flex items-center justify-center p-6 text-center"
                    >
                      <div className="max-w-md">
                        <div className="w-16 h-16 rounded-full bg-white/10 flex items-center justify-center mx-auto mb-6">
                          <Lock className="w-8 h-8 text-white" />
                        </div>
                        <h2 className="text-2xl md:text-3xl font-bold text-white mb-3">Preview Complete</h2>
                        <p className="text-gray-400 mb-8 text-sm">
                          Unlock unlimited access to all live safaris, recordings, and exclusive content.
                        </p>
                        <div className="space-y-3">
                          <Button 
                            onClick={() => handleUnlock('subscription')}
                            className="w-full h-12 rounded-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold border-none"
                          >
                            <Crown className="w-4 h-4 mr-2" /> Subscribe $29/mo
                          </Button>
                          <Button 
                            variant="outline" 
                            onClick={() => handleUnlock('one-time')} 
                            className="w-full h-12 rounded-full border-white/20 bg-white/5 hover:bg-white/10 font-bold text-white"
                          >
                            <CreditCard className="w-4 h-4 mr-2" /> Pay Once $9.99
                          </Button>
                        </div>
                        <button 
                          onClick={handleRestartPreview}
                          className="text-gray-500 text-xs mt-6 font-medium hover:text-gray-300 transition-colors"
                        >
                          Restart preview instead
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <AnimatePresence>
                  {showControls && (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="absolute inset-0 z-20 pointer-events-none"
                    >
                      <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
                        <div className="flex gap-2">
                          <Badge className="bg-red-600 text-white border-none px-3 py-1.5 rounded-md font-semibold text-xs shadow-lg">
                            <span className="w-2 h-2 bg-white rounded-full mr-2 inline-block animate-pulse" />
                            LIVE
                          </Badge>
                          <Badge className="bg-black/60 backdrop-blur-sm border-none text-white px-3 py-1.5 rounded-md font-medium text-xs">
                            <Users className="w-3 h-3 mr-1.5" /> {viewerCount.toLocaleString()}
                          </Badge>
                        </div>
                        <div className="flex gap-2">
                          <button 
                            className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors"
                            data-testid="button-like-video"
                          >
                            <Heart className="w-4 h-4 text-white" />
                          </button>
                          <button 
                            className="w-9 h-9 rounded-full bg-black/60 backdrop-blur-sm flex items-center justify-center hover:bg-black/80 transition-colors"
                            data-testid="button-share-video"
                          >
                            <Share2 className="w-4 h-4 text-white" />
                          </button>
                        </div>
                      </div>

                      <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 pointer-events-auto">
                        <div className="h-1 bg-white/20 rounded-full mb-4 overflow-hidden">
                          <div className="h-full bg-red-600 rounded-full w-1/3 relative">
                            <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 bg-red-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </div>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-3">
                            <button 
                              onClick={() => setIsPlaying(!isPlaying)}
                              className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                              data-testid="button-play-pause"
                            >
                              {isPlaying ? <Pause className="w-5 h-5 text-white" /> : <Play className="w-5 h-5 text-white fill-white" />}
                            </button>
                            <button 
                              onClick={() => setIsMuted(!isMuted)} 
                              className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                              data-testid="button-mute"
                            >
                              {isMuted ? <VolumeX className="w-5 h-5 text-white" /> : <Volume2 className="w-5 h-5 text-white" />}
                            </button>
                            {isPreviewMode && isPlaying && (
                              <div className="flex items-center gap-2 text-white text-sm font-medium">
                                <span>{Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}</span>
                                <span className="text-white/50">/</span>
                                <span className="text-white/50">2:00</span>
                              </div>
                            )}
                          </div>
                          <div className="flex items-center gap-1">
                            <button 
                              onClick={() => setIsTheaterMode(!isTheaterMode)}
                              className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                              data-testid="button-theater"
                            >
                              <Settings className="w-5 h-5 text-white" />
                            </button>
                            <button 
                              onClick={toggleFullscreen}
                              className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-colors"
                              data-testid="button-fullscreen"
                            >
                              {isFullscreen ? <Minimize2 className="w-5 h-5 text-white" /> : <Maximize2 className="w-5 h-5 text-white" />}
                            </button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <div className="py-4">
                <h1 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                  Maasai Mara Sunset Safari - Live Wildlife Experience
                </h1>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-600 dark:text-gray-400">
                  <span className="flex items-center gap-1">
                    <Users className="w-4 h-4" /> {viewerCount.toLocaleString()} watching now
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-4 h-4" /> Started 45 min ago
                  </span>
                </div>
                
                <div className="flex items-center justify-between mt-4 pt-4 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-[#ff7e29] to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                      JX
                    </div>
                    <div>
                      <h3 className="font-bold text-gray-900 dark:text-white">Jambo Xpress Safaris</h3>
                      <p className="text-sm text-gray-500">12K subscribers</p>
                    </div>
                    <Button className="rounded-full bg-gray-900 dark:bg-white dark:text-gray-900 hover:bg-gray-800 dark:hover:bg-gray-100 font-semibold ml-2">
                      <Bell className="w-4 h-4 mr-2" /> Subscribe
                    </Button>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex bg-gray-100 dark:bg-gray-800 rounded-full overflow-hidden">
                      <button className="flex items-center gap-2 px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" data-testid="button-like">
                        <ThumbsUp className="w-4 h-4" />
                        <span className="font-medium text-sm">2.4K</span>
                      </button>
                      <div className="w-px bg-gray-200 dark:bg-gray-700" />
                      <button className="px-4 py-2 hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors" data-testid="button-dislike">
                        <ThumbsDown className="w-4 h-4" />
                      </button>
                    </div>
                    <Button variant="ghost" className="rounded-full bg-gray-100 dark:bg-gray-800">
                      <Share2 className="w-4 h-4 mr-2" /> Share
                    </Button>
                    <Button variant="ghost" size="icon" className="rounded-full bg-gray-100 dark:bg-gray-800">
                      <MoreHorizontal className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                <Card className="mt-4 bg-gray-50 dark:bg-gray-900 border-none rounded-xl">
                  <CardContent className="p-4">
                    <div className="flex flex-wrap gap-4 mb-3">
                      {liveStats.map((stat, i) => (
                        <div key={i} className="flex items-center gap-2">
                          <stat.icon className={`w-4 h-4 ${stat.color}`} />
                          <span className="font-bold text-gray-900 dark:text-white">{stat.value}</span>
                          <span className="text-gray-500 text-sm">{stat.label}</span>
                        </div>
                      ))}
                    </div>
                    <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                      Experience the wild through our cinematic 4K live stream. Watch as our expert guides take you on a sunset safari through the Maasai Mara, home to the Big Five and the Great Migration.
                    </p>
                    <button className="text-sm font-semibold text-gray-900 dark:text-white mt-2">Show more</button>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-4 pb-8">
                <h2 className="text-lg font-bold text-gray-900 dark:text-white flex items-center gap-2">
                  <History className="w-5 h-5" /> Watch Again
                </h2>
                <div className="grid gap-4">
                  {pastExperiences.map((exp, i) => (
                    <div key={i} className="flex gap-4 group cursor-pointer">
                      <div className="w-40 aspect-video rounded-lg overflow-hidden shrink-0 relative bg-gray-100 dark:bg-gray-800">
                        <img src={exp.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" alt={exp.title} />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                          <Play className="w-8 h-8 text-white fill-white" />
                        </div>
                        <Badge className="absolute bottom-2 right-2 bg-black/80 text-white border-none text-xs px-1.5 py-0.5">
                          {exp.duration}
                        </Badge>
                      </div>
                      <div className="flex-1 py-1">
                        <h3 className="font-semibold text-gray-900 dark:text-white group-hover:text-[#ff7e29] transition-colors line-clamp-2">{exp.title}</h3>
                        <p className="text-sm text-gray-500 mt-1">Jambo Xpress Safaris</p>
                        <div className="flex items-center gap-3 text-xs text-gray-500 mt-1">
                          <span>{exp.views} views</span>
                          <span className="flex items-center gap-1">
                            <Star className="w-3 h-3 fill-yellow-500 text-yellow-500" /> {exp.rating}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className={`${isTheaterMode ? 'hidden' : 'lg:col-span-1'}`}>
              <Card className="sticky top-24 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-xl overflow-hidden">
                <CardHeader className="p-4 border-b border-gray-100 dark:border-gray-800 bg-gray-50 dark:bg-gray-900">
                  <CardTitle className="text-base font-bold flex items-center gap-2">
                    <MessageSquare className="w-5 h-5 text-[#ff7e29]" />
                    Live Chat
                    <Badge className="ml-auto bg-red-100 dark:bg-red-900/30 text-red-600 dark:text-red-400 border-none text-xs">
                      {viewerCount} online
                    </Badge>
                  </CardTitle>
                </CardHeader>
                <div className="h-[400px] overflow-y-auto p-4 space-y-4 bg-white dark:bg-gray-950">
                  {[
                    { user: "Sarah J.", msg: "The lions are waking up! Amazing!", avatar: "S", color: "bg-pink-500" },
                    { user: "Mark R.", msg: "Best quality I've ever seen", avatar: "M", color: "bg-blue-500" },
                    { user: "Guide Peter", msg: "Moving towards the river now, watch for hippos!", isHost: true, avatar: "P", color: "bg-[#ff7e29]" },
                    { user: "Emma L.", msg: "This is incredible!", avatar: "E", color: "bg-purple-500" },
                    { user: "James K.", msg: "Can we get a closeup?", avatar: "J", color: "bg-green-500" },
                  ].map((chat, i) => (
                    <motion.div 
                      key={i} 
                      className={`flex gap-3 ${chat.isHost ? 'bg-orange-50 dark:bg-orange-900/20 -mx-4 px-4 py-3 border-l-2 border-[#ff7e29]' : ''}`}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: i * 0.1 }}
                    >
                      <div className={`w-8 h-8 rounded-full ${chat.color} flex items-center justify-center text-white text-xs font-bold shrink-0`}>
                        {chat.avatar}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2">
                          <span className={`text-xs font-bold ${chat.isHost ? 'text-[#ff7e29]' : 'text-gray-700 dark:text-gray-300'}`}>
                            {chat.user}
                          </span>
                          {chat.isHost && (
                            <Badge className="bg-[#ff7e29]/10 text-[#ff7e29] border-none text-[10px] px-1.5">HOST</Badge>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-gray-400 break-words">{chat.msg}</p>
                      </div>
                    </motion.div>
                  ))}
                </div>
                <div className="p-3 bg-gray-50 dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800">
                  <div className="flex gap-2">
                    <Input 
                      placeholder="Say something..." 
                      className="h-10 rounded-full bg-white dark:bg-gray-800 border-gray-200 dark:border-gray-700 text-sm" 
                      data-testid="input-chat"
                    />
                    <Button size="icon" className="h-10 w-10 rounded-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 shrink-0">
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </Card>

              <Card className="mt-6 bg-gradient-to-br from-[#ff7e29] to-orange-600 border-none rounded-xl overflow-hidden text-white">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <Crown className="w-8 h-8" />
                    <div>
                      <h3 className="font-bold text-lg">Go Premium</h3>
                      <p className="text-white/80 text-sm">Unlimited safari access</p>
                    </div>
                  </div>
                  <ul className="space-y-2 mb-6 text-sm">
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      All live streams & recordings
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      Exclusive behind-the-scenes
                    </li>
                    <li className="flex items-center gap-2">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                      Priority chat access
                    </li>
                  </ul>
                  <Button 
                    className="w-full bg-white text-[#ff7e29] hover:bg-white/90 font-bold rounded-full"
                    onClick={() => window.location.href = '/pricing'}
                    data-testid="button-go-premium"
                  >
                    Subscribe $29/mo
                  </Button>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>

        <div className={`${isTheaterMode ? 'hidden' : ''} max-w-7xl mx-auto px-4 lg:px-6 py-12`}>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Calendar className="w-5 h-5 text-[#ff7e29]" />
              Upcoming Live Streams
            </h2>
            <Button variant="ghost" className="text-[#ff7e29] font-semibold">
              View All <ChevronRight className="w-4 h-4 ml-1" />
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
                <Card className="overflow-hidden rounded-xl border border-gray-200 dark:border-gray-800 hover:shadow-lg transition-all group cursor-pointer bg-white dark:bg-gray-900">
                  <div className="relative aspect-video">
                    <img src={exp.image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" alt={exp.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                    <Badge className="absolute top-3 left-3 bg-white/90 dark:bg-gray-900/90 text-gray-900 dark:text-white border-none font-medium text-xs">
                      <Calendar className="w-3 h-3 mr-1" /> {exp.date}
                    </Badge>
                    <Badge className="absolute top-3 right-3 bg-blue-500 text-white border-none font-medium text-xs">
                      <Users className="w-3 h-3 mr-1" /> {exp.viewers}
                    </Badge>
                    <div className="absolute bottom-3 left-3 right-3">
                      <h3 className="text-lg font-bold text-white">{exp.title}</h3>
                    </div>
                  </div>
                  <div className="p-4 flex items-center justify-between">
                    <Button variant="ghost" size="sm" className="text-gray-600 dark:text-gray-400 font-medium">
                      <Bell className="w-4 h-4 mr-2" /> Remind Me
                    </Button>
                    <Button size="sm" className="rounded-full bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-bold">
                      Reserve ${exp.price}
                    </Button>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </main>
      {!isTheaterMode && <Footer />}
    </div>
  );
}
