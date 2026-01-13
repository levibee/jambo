import { Button } from "@/components/ui/button";
import { useLocation } from "wouter";
import bgPattern from "@assets/generated_images/dark_abstract_topographic_map_of_kenya_texture.png";

export function EarnIncome() {
  const [, setLocation] = useLocation();
  return (
    <section className="py-20 bg-background relative overflow-hidden">
      {/* Background Texture */}
      <div className="absolute inset-0 opacity-10">
        <img src={bgPattern} alt="" className="w-full h-full object-cover" />
      </div>
      
      <div className="container mx-auto px-4 relative z-10">
        <div className="bg-white border border-gray-200 rounded-3xl p-10 md:p-16 text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-12 shadow-2xl relative overflow-hidden">
          {/* Decorative Glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[100px] rounded-full pointer-events-none" />
          
          <div className="max-w-xl relative z-10">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Share Your Passion, Earn Income</h2>
            <p className="text-gray-600 text-lg mb-8 leading-relaxed">
              Join our community of drivers and hosts. List your vehicle or experience and start earning today with our trusted platform.
            </p>
            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <Button 
                onClick={() => setLocation("/login")}
                className="bg-primary hover:bg-primary/90 text-primary-foreground font-bold rounded-full px-8 py-6 text-lg shadow-lg shadow-primary/20"
              >
                Become a Driver
              </Button>
              <Button 
                onClick={() => setLocation("/login")}
                variant="outline" 
                className="border-[#F97316] bg-[#F97316] hover:bg-[#F97316]/90 text-white font-bold rounded-full px-8 py-6 text-lg shadow-lg shadow-orange-500/20"
              >
                Become a Host
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
