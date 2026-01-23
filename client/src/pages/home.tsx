import { Link } from "wouter";
import { Navbar } from "@/components/layout/Navbar";
import { Hero } from "@/components/home/Hero";
import { Stats } from "@/components/home/Stats";
import { Experiences } from "@/components/home/Experiences";
import { HowItWorks } from "@/components/home/HowItWorks";
import { WhyChoose } from "@/components/home/WhyChoose";
import { EarnIncome } from "@/components/home/EarnIncome";
import { Footer } from "@/components/layout/Footer";
import { FloatingCTA } from "@/components/ui/FloatingCTA";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, MapPin, TrendingUp, ArrowRight, Smartphone, Wifi, Bell, Download, Zap, Shield, Star } from "lucide-react";
import { motion } from "framer-motion";
import { usePwaInstall } from "@/hooks/use-pwa-install";

import lionImage from "@assets/maasai-mara-lion-king_1767695456768.jpeg";
import nairobiImage from "@assets/Nairobi-National-Park_1767695533178.jpg";

const featuredSafaris = [
  {
    title: "Maasai Mara Migration",
    price: "1,250",
    image: lionImage,
    tag: "Popular",
    slug: "maasai-mara-great-migration"
  },
  {
    title: "Nairobi National Park",
    price: "150",
    image: nairobiImage,
    tag: "City Safari",
    slug: "nairobi-national-park-day-trip"
  }
];

const pwaFeatures = [
  { icon: Zap, title: "Lightning Fast", desc: "Instant access to bookings" },
  { icon: Wifi, title: "Works Offline", desc: "View trips without internet" },
  { icon: Bell, title: "Push Alerts", desc: "Real-time booking updates" },
  { icon: Shield, title: "Secure & Private", desc: "Your data stays safe" }
];

export default function Home() {
  const { canShowInstallPrompt, isIOS, isInstalled, promptInstall } = usePwaInstall();

  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden md:overflow-y-auto">
      <Navbar />
      <main className="relative">
        <Hero />
        <Experiences />
        {/* Featured Safaris Section moved below Experience the Real Magical Kenya (Experiences) */}
        <section className="py-32 px-6 bg-[#fffaf5]">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
              <div>
                <Badge className="bg-orange-50 text-[#ff7e29] border-orange-100 mb-4 font-black px-4 py-1.5 rounded-full">MUST-VISIT DESTINATIONS</Badge>
                <h2 className="text-5xl md:text-6xl font-black text-gray-900 leading-tight">Featured Wildlife <br/><span className="text-[#ff7e29]">Experiences.</span></h2>
              </div>
              <Link href="/safaris">
                <Button variant="ghost" className="text-[#ff7e29] font-black text-lg h-16 px-8 rounded-2xl hover:bg-orange-50">
                  View All Safaris <ArrowRight className="ml-2 w-6 h-6" />
                </Button>
              </Link>
            </div>

            <div className="grid md:grid-cols-2 gap-12">
              {featuredSafaris.map((safari, i) => (
                <Link key={i} href={`/safaris/${safari.slug}`}>
                  <motion.div 
                    whileHover={{ y: -15 }}
                    className="group relative h-[500px] rounded-[3.5rem] overflow-hidden cursor-pointer shadow-2xl"
                  >
                    <img src={safari.image} className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" alt={safari.title} />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent" />
                    <div className="absolute top-8 left-8">
                      <Badge className="bg-[#ff7e29] text-white px-6 py-2 rounded-full font-black tracking-widest text-xs uppercase shadow-xl">{safari.tag}</Badge>
                    </div>
                    <div className="absolute bottom-10 left-10 right-10">
                      <p className="text-white/60 text-sm font-black uppercase tracking-[0.2em] mb-2">From ${safari.price}</p>
                      <h3 className="text-4xl md:text-5xl font-black text-white group-hover:text-[#ff7e29] transition-colors leading-[1.1]">{safari.title}</h3>
                      <div className="mt-8 flex items-center gap-6 text-white/80 font-bold">
                        <span className="flex items-center gap-2"><Clock className="w-5 h-5 text-[#ff7e29]" /> 5-10 Days</span>
                        <span className="flex items-center gap-2"><MapPin className="w-5 h-5 text-[#ff7e29]" /> National Parks</span>
                        <span className="flex items-center gap-2 text-[#ff7e29]"><TrendingUp className="w-5 h-5" /> Trending</span>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </div>
          </div>
        </section>
        <HowItWorks />
        <WhyChoose />
        <EarnIncome />
        
        {/* Review Section */}
        <section className="py-32 px-6 bg-white overflow-hidden">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <Badge className="bg-orange-50 text-[#ff7e29] border-orange-100 mb-4 font-black px-4 py-1.5 rounded-full">TESTIMONIALS</Badge>
              <h2 className="text-5xl font-black text-gray-900">What Our <span className="text-[#ff7e29]">Travelers Say.</span></h2>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {[
                { name: "Sarah Johnson", role: "Solo Traveler", comment: "The Maasai Mara safari was life-changing. Everything was perfectly organized from airport pickup to the bush camps.", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop" },
                { name: "David Mckenzie", role: "Adventure Blogger", comment: "Jambo Xpress makes Kenya travel seamless. Their virtual tours are also top-notch for planning my real trips.", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" },
                { name: "Amina Okello", role: "Business Traveler", comment: "The airport transfers are incredibly reliable. Their fleet is modern and drivers are professional.", image: "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop" }
              ].map((review, i) => (
                <Card key={i} className="border-none shadow-sm rounded-3xl bg-gray-50 p-8 hover-elevate">
                  <div className="flex items-center gap-4 mb-6">
                    <img src={review.image} className="w-14 h-14 rounded-full object-cover border-2 border-[#ff7e29]" alt={review.name} />
                    <div>
                      <h4 className="font-black text-gray-900">{review.name}</h4>
                      <p className="text-sm text-gray-500">{review.role}</p>
                    </div>
                  </div>
                  <div className="flex gap-1 mb-4">
                    {[1,2,3,4,5].map(s => <Star key={s} className="w-4 h-4 text-[#ff7e29] fill-[#ff7e29]" />)}
                  </div>
                  <p className="text-gray-600 leading-relaxed italic">"{review.comment}"</p>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* Get the App Section */}
        {!isInstalled && (
          <section className="py-24 px-6 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 relative overflow-hidden">
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 left-0 w-96 h-96 bg-[#ff7e29] rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-orange-500 rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
            </div>
            <div className="max-w-6xl mx-auto relative z-10">
              <div className="grid lg:grid-cols-2 gap-16 items-center">
                <div>
                  <Badge className="bg-[#ff7e29]/20 text-[#ff7e29] border-[#ff7e29]/30 mb-6 font-black px-4 py-1.5 rounded-full">
                    MOBILE APP
                  </Badge>
                  <h2 className="text-4xl md:text-5xl lg:text-6xl font-black text-white mb-6 leading-tight">
                    Get Jambo Xpress <br/>
                    <span className="text-[#ff7e29]">On Your Phone</span>
                  </h2>
                  <p className="text-xl text-gray-400 mb-10 leading-relaxed">
                    Install our app for instant access to bookings, real-time updates, and seamless travel planning - all from your home screen.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-10">
                    {pwaFeatures.map((feature, i) => (
                      <motion.div
                        key={i}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        className="flex items-center gap-3 bg-white/5 backdrop-blur-sm rounded-2xl p-4 border border-white/10"
                      >
                        <div className="w-10 h-10 rounded-xl bg-[#ff7e29]/20 flex items-center justify-center flex-shrink-0">
                          <feature.icon className="w-5 h-5 text-[#ff7e29]" />
                        </div>
                        <div>
                          <p className="text-white font-bold text-sm">{feature.title}</p>
                          <p className="text-gray-500 text-xs">{feature.desc}</p>
                        </div>
                      </motion.div>
                    ))}
                  </div>

                  {canShowInstallPrompt ? (
                    <Button
                      onClick={promptInstall}
                      className="h-16 px-10 rounded-2xl bg-[#ff7e29] hover:bg-[#ff7e29]/90 text-white font-black text-lg shadow-2xl shadow-orange-500/30 transition-all hover:scale-105"
                    >
                      <Download className="w-6 h-6 mr-3" />
                      Install Free App
                    </Button>
                  ) : isIOS ? (
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                      <p className="text-white font-bold mb-2 flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-[#ff7e29]" />
                        Install on iPhone/iPad
                      </p>
                      <p className="text-gray-400 text-sm">
                        Tap the <span className="text-white font-bold">Share</span> button in Safari, then select <span className="text-white font-bold">"Add to Home Screen"</span>
                      </p>
                    </div>
                  ) : (
                    <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                      <p className="text-white font-bold mb-2 flex items-center gap-2">
                        <Smartphone className="w-5 h-5 text-[#ff7e29]" />
                        Install the App
                      </p>
                      <p className="text-gray-400 text-sm">
                        Open this site in Chrome or Safari on your mobile device to install the app
                      </p>
                    </div>
                  )}
                </div>

                <div className="hidden lg:flex justify-center">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="relative"
                  >
                    <div className="w-72 h-[580px] bg-gradient-to-br from-gray-800 to-gray-900 rounded-[3rem] p-3 shadow-2xl border border-white/10">
                      <div className="w-full h-full bg-gradient-to-br from-[#ff7e29]/20 to-orange-600/10 rounded-[2.5rem] flex flex-col items-center justify-center relative overflow-hidden">
                        <div className="absolute top-6 w-24 h-6 bg-black rounded-full" />
                        <div className="text-center p-8">
                          <div className="w-20 h-20 bg-[#ff7e29] rounded-3xl mx-auto mb-6 flex items-center justify-center shadow-lg">
                            <span className="text-white font-black text-2xl">JX</span>
                          </div>
                          <h4 className="text-white font-black text-xl mb-2">Jambo Xpress</h4>
                          <p className="text-gray-400 text-sm mb-8">Your Safari Companion</p>
                          <div className="space-y-3">
                            <div className="h-12 bg-white/10 rounded-xl" />
                            <div className="h-12 bg-white/10 rounded-xl" />
                            <div className="h-20 bg-white/10 rounded-xl" />
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="absolute -bottom-4 -right-4 w-40 h-40 bg-[#ff7e29]/30 rounded-full blur-3xl" />
                  </motion.div>
                </div>
              </div>
            </div>
          </section>
        )}
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
