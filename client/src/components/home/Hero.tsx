import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_cinematic_luxury_safari_jeep_at_night_with_warm_lighting.png";
import { ArrowDown, MapPin, Star, Download, Car, Tent, Info, Video, Globe, Map } from "lucide-react";
import { useRef } from "react";
import { Link } from "wouter";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  const navTabs = [
    { label: "Transfers", icon: Car, href: "/transfers" },
    { label: "Experiences", icon: Tent, href: "/adventures" },
    { label: "Safaris", icon: Map, href: "/safaris" },
    { label: "Virtual Tours", icon: Video, href: "/adventures/virtual" },
    { label: "Partners", icon: Globe, href: "/partner-dashboard" }
  ];

  return (
    <section ref={containerRef} className="relative min-h-[110vh] md:min-h-screen flex items-center justify-center overflow-visible bg-noise">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0 h-full w-full"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-black/60 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-20" />
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-30 pt-20 pb-20">
        <motion.div 
          className="max-w-6xl mx-auto text-center"
          style={{ opacity }}
        >
          {/* Floating Badge */}
          <motion.div 
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white mb-12 mx-auto cursor-pointer hover:bg-white/10 transition-colors"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex -space-x-2">
              <img src="https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop" className="w-8 h-8 rounded-full border-2 border-[#ff7e29] object-cover" alt="User" />
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop" className="w-8 h-8 rounded-full border-2 border-[#ff7e29] object-cover" alt="User" />
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop" className="w-8 h-8 rounded-full border-2 border-[#ff7e29] object-cover" alt="User" />
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop" className="w-8 h-8 rounded-full border-2 border-[#ff7e29] object-cover" alt="User" />
            </div>
            <span className="text-sm font-black pr-1 tracking-wider uppercase">Trusted by 10k+ Travelers</span>
            <Star className="w-4 h-4 text-[#ff7e29] fill-[#ff7e29]" />
          </motion.div>

          {/* Main Headline */}
          <div className="flex flex-col items-center justify-center mb-12 relative">
            <motion.h1 
              className="text-7xl md:text-9xl lg:text-[12rem] font-heading font-black leading-[0.8] tracking-tighter text-white"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              JAMBO
            </motion.h1>
            <motion.div 
              className="relative z-10 flex flex-col md:flex-row items-center gap-4 md:gap-8 -mt-2 md:-mt-6"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
               <span className="text-5xl md:text-8xl lg:text-9xl font-heading font-thin italic text-[#ff7e29]">
                XPRESS
               </span>
               <div className="hidden md:block w-40 h-1.5 bg-[#ff7e29] rounded-full" />
               <span className="text-2xl md:text-3xl font-sans font-black tracking-[0.3em] uppercase text-[#ff7e29]">
                 Kenya
               </span>
            </motion.div>
          </div>
          
          {/* PWA App Link */}
          <motion.div
            className="mb-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
          >
            <a 
              href="/manifest.json" 
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white/10 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition-all text-sm font-bold"
            >
              <Download className="w-4 h-4 text-[#ff7e29]" />
              Install Jambo Xpress App
            </a>
          </motion.div>

          <motion.p 
            className="text-xl md:text-3xl text-white/80 mb-16 max-w-3xl mx-auto leading-relaxed font-medium"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            Experience the new standard for luxury travel. 
            <br className="hidden md:block"/>
            <span className="text-white font-black">Seamless transfers</span> meets 
            <span className="text-[#ff7e29] font-black"> authentic local experiences</span>.
          </motion.p>
          
          {/* Navigation Tabs */}
          <div className="grid grid-cols-2 md:grid-cols-5 gap-4 max-w-5xl mx-auto relative z-[60] mt-16 px-4">
            {navTabs.map((tab, i) => (
              <Link key={i} href={tab.href}>
                <Button 
                  variant="outline" 
                  className="w-full h-auto py-6 rounded-[2rem] bg-white border-none shadow-[0_20px_50px_rgba(0,0,0,0.1)] hover:shadow-[0_20px_50px_rgba(255,126,41,0.2)] hover:bg-[#ff7e29] hover:text-white transition-all duration-500 group flex flex-col items-center justify-center gap-4 text-gray-900 overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
                  <div className="p-4 rounded-2xl bg-gray-50 group-hover:bg-white/20 transition-all duration-500 transform group-hover:scale-110 group-hover:rotate-3 shadow-inner">
                    {typeof tab.icon === 'string' ? (
                      <img src={tab.icon} className="w-7 h-7 object-contain filter group-hover:invert transition-all" alt={tab.label} />
                    ) : (
                      <tab.icon className="w-7 h-7 text-[#ff7e29] group-hover:text-white transition-colors" />
                    )}
                  </div>
                  <span className="font-black uppercase tracking-[0.25em] text-[10px] antialiased relative z-10">{tab.label}</span>
                </Button>
              </Link>
            ))}
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div 
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/40"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <span className="text-xs uppercase tracking-widest">Scroll to Explore</span>
          <ArrowDown className="w-5 h-5" />
        </motion.div>
      </div>
    </section>
  );
}
