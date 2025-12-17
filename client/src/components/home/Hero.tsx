import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import heroBg from "@assets/generated_images/dark_moody_abstract_texture_for_hero_background.png";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-24 overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 z-0">
        <motion.img 
          src={heroBg} 
          alt="Hero Background" 
          className="w-full h-full object-cover"
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        />
        <div className="absolute inset-0 bg-black/40 z-10" />
      </div>

      <div className="container mx-auto px-4 md:px-6 relative z-20">
        <motion.div 
          className="max-w-3xl"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <h1 className="text-5xl md:text-7xl font-heading font-bold leading-tight text-white mb-6">
            Smooth Landings, <br />
            <span className="text-primary">Smooth Rides</span>
          </h1>
          
          <p className="text-lg md:text-xl text-gray-200 mb-10 max-w-xl leading-relaxed">
            From seamless airport transfers to unforgettable safaris and local experiences. 
            Discover Nairobi and beyond with verified drivers and passionate local hosts.
          </p>

          <div className="flex flex-wrap gap-4">
            <Button size="lg" className="h-14 px-8 text-lg font-bold bg-primary hover:bg-primary/90 text-white rounded-md">
              Book Transfer
            </Button>
            <Button size="lg" variant="outline" className="h-14 px-8 text-lg font-bold text-white border-white/20 hover:bg-white/10 hover:text-white rounded-md backdrop-blur-sm">
              Explore Experiences <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
          </div>

          <div className="flex flex-wrap gap-6 mt-8 text-sm font-medium text-white/60">
            <a href="#" className="hover:text-white transition-colors">Become a Driver</a>
            <a href="#" className="hover:text-white transition-colors">Become a Host</a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
