import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_cinematic_luxury_safari_jeep_at_night_with_warm_lighting.png";
import { ArrowDown, Globe, Shield, Star } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 400]);
  const opacity = useTransform(scrollY, [0, 500], [1, 0]);

  return (
    <section ref={containerRef} className="relative min-h-[110vh] flex items-center justify-center overflow-hidden bg-noise">
      {/* Parallax Background */}
      <motion.div 
        className="absolute inset-0 z-0"
        style={{ y }}
      >
        <div className="absolute inset-0 bg-black/30 z-10" />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/20 to-background z-20" />
        <img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover scale-110"
        />
      </motion.div>

      <div className="container mx-auto px-4 relative z-30 pt-20">
        <motion.div 
          className="max-w-6xl mx-auto text-center"
          style={{ opacity }}
        >
          {/* Floating Badge */}
          <motion.div 
            className="inline-flex items-center gap-3 px-5 py-2.5 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 text-white mb-10 mx-auto cursor-pointer hover:bg-white/10 transition-colors"
            initial={{ y: -50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="flex -space-x-2">
              {[1,2,3].map(i => (
                <div key={i} className="w-6 h-6 rounded-full bg-gray-400 border-2 border-black" />
              ))}
            </div>
            <span className="text-sm font-medium pr-1">Trusted by 10k+ Travelers</span>
            <Star className="w-4 h-4 text-primary fill-primary" />
          </motion.div>

          {/* Main Headline - Broken Layout for Impact */}
          <div className="flex flex-col items-center justify-center mb-8 relative">
            <motion.h1 
              className="text-6xl md:text-8xl lg:text-[10rem] font-heading font-black leading-[0.85] tracking-tighter text-white mix-blend-overlay"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            >
              JAMBO
            </motion.h1>
            <motion.div 
              className="relative z-10 flex flex-col md:flex-row items-center gap-4 md:gap-8 -mt-2 md:-mt-8"
              initial={{ y: 100, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            >
               <span className="text-4xl md:text-7xl lg:text-8xl font-heading font-thin italic text-white/90">
                XPRESS
               </span>
               <div className="hidden md:block w-32 h-1 bg-primary rounded-full" />
               <span className="text-xl md:text-2xl font-sans font-light tracking-widest uppercase text-primary">
                 Kenya
               </span>
            </motion.div>
          </div>
          
          <motion.p 
            className="text-lg md:text-2xl text-white/70 mb-12 max-w-2xl mx-auto leading-relaxed font-light"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.6 }}
          >
            The new standard for luxury travel. 
            <span className="text-white font-medium"> Seamless transfers</span> meets 
            <span className="text-white font-medium"> authentic local experiences</span>.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center justify-center gap-6"
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.8 }}
          >
            <Button size="lg" className="h-16 px-10 rounded-full bg-primary hover:bg-primary/90 text-white text-lg font-bold shadow-2xl shadow-primary/30 hover:shadow-primary/50 transition-all hover:scale-105">
              Book Your Ride
            </Button>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer group">
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Globe className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">Global Standards</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 hover:text-white transition-colors cursor-pointer group">
                <div className="p-2 rounded-full bg-white/5 group-hover:bg-white/10 transition-colors">
                  <Shield className="w-5 h-5" />
                </div>
                <span className="text-sm font-medium">Verified Safety</span>
              </div>
            </div>
          </motion.div>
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
