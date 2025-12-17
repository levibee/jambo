import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Phone, User } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 50);
  });

  return (
    <motion.nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-background/80 backdrop-blur-md border-b border-white/10 py-3 shadow-lg"
          : "bg-transparent py-5"
      }`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
        <Link href="/">
          <a className="flex items-center gap-2 group">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center transform group-hover:rotate-12 transition-transform">
              <span className="text-primary-foreground font-bold text-lg">T</span>
            </div>
            <span className="font-heading font-bold text-xl md:text-2xl tracking-tight text-white">
              Tangerine<span className="text-primary">Transfers</span>
            </span>
          </a>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          <a href="#services" className="text-sm font-medium text-white/80 hover:text-primary transition-colors">Services</a>
          <a href="#fleet" className="text-sm font-medium text-white/80 hover:text-primary transition-colors">Fleet</a>
          <a href="#about" className="text-sm font-medium text-white/80 hover:text-primary transition-colors">About</a>
          <a href="#contact" className="text-sm font-medium text-white/80 hover:text-primary transition-colors">Contact</a>
          
          <div className="flex items-center gap-4 pl-4 border-l border-white/10">
            <a href="tel:+1234567890" className="flex items-center gap-2 text-white/90 hover:text-primary transition-colors">
              <Phone className="w-4 h-4" />
              <span className="text-sm font-medium">+1 (555) 123-4567</span>
            </a>
            <Button className="bg-primary hover:bg-primary/90 text-primary-foreground font-semibold rounded-full px-6">
              Book Now
            </Button>
          </div>
        </div>

        {/* Mobile Menu */}
        <div className="md:hidden">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon" className="text-white hover:bg-white/10">
                <Menu className="w-6 h-6" />
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="bg-card border-l-white/10 w-[300px] p-0">
              <div className="flex flex-col h-full p-6">
                <div className="flex items-center gap-2 mb-8">
                  <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
                    <span className="text-primary-foreground font-bold text-lg">T</span>
                  </div>
                  <span className="font-heading font-bold text-xl text-white">
                    Tangerine<span className="text-primary">Transfers</span>
                  </span>
                </div>
                
                <nav className="flex flex-col gap-6 flex-1">
                  <a href="#services" className="text-lg font-medium text-white/80 hover:text-primary transition-colors">Services</a>
                  <a href="#fleet" className="text-lg font-medium text-white/80 hover:text-primary transition-colors">Fleet</a>
                  <a href="#about" className="text-lg font-medium text-white/80 hover:text-primary transition-colors">About</a>
                  <a href="#contact" className="text-lg font-medium text-white/80 hover:text-primary transition-colors">Contact</a>
                </nav>

                <div className="mt-auto space-y-4">
                  <Button className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-semibold py-6 text-lg">
                    Book Now
                  </Button>
                  <a href="tel:+1234567890" className="flex items-center justify-center gap-2 text-white/60 hover:text-primary transition-colors py-2">
                    <Phone className="w-4 h-4" />
                    <span className="text-sm">+1 (555) 123-4567</span>
                  </a>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </motion.nav>
  );
}
