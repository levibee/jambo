import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_cinematic_luxury_safari_jeep_at_night_with_warm_lighting.png";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        />
        {/* Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/70 to-transparent z-10" />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <motion.div 
          className="max-w-4xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <motion.div 
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 text-primary font-medium text-sm mb-6"
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.5 }}
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
            </span>
            Explore Kenya with Jambo Xpress
          </motion.div>

          <h1 className="text-5xl md:text-7xl lg:text-8xl font-heading font-bold leading-[1.1] text-white mb-6 tracking-tight">
            Seamless Journeys, <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">
              Authentic Adventures
            </span>
          </h1>
          
          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-xl leading-relaxed">
            From seamless airport transfers to unforgettable safaris and local experiences. 
            Discover Nairobi and beyond with verified drivers and passionate local hosts.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 text-primary-foreground rounded-full shadow-lg shadow-primary/20 transition-all hover:scale-105">
              Book Transfer
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold text-white border-white/20 hover:bg-white/10 hover:text-white rounded-full backdrop-blur-sm transition-all hover:scale-105">
              Explore Experiences <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 mt-10 text-sm font-medium text-white/50">
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Become a Driver
            </a>
            <a href="#" className="hover:text-primary transition-colors flex items-center gap-2">
              <div className="w-1.5 h-1.5 rounded-full bg-primary" />
              Become a Host
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
