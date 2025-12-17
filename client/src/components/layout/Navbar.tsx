import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X } from "lucide-react";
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
      className={`fixed top-6 left-0 right-0 z-50 transition-all duration-300`}
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="container mx-auto px-4 flex justify-center">
        <div className={`
          flex items-center justify-between gap-8 px-6 py-3 rounded-full transition-all duration-300
          ${scrolled ? "bg-white/90 backdrop-blur-md shadow-lg border border-gray-200" : "bg-white/95 backdrop-blur-sm shadow-md"}
        `}>
          <Link href="/">
            <a className="flex items-center gap-2">
              <span className="font-heading font-bold text-xl text-primary">Jambo</span>
            </a>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-6">
            <a href="#" className="text-sm font-medium text-gray-800 hover:text-primary transition-colors">Home</a>
            <a href="#experiences" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Experiences</a>
            <a href="#transfers" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Transfers</a>
            <a href="#contact" className="text-sm font-medium text-gray-600 hover:text-primary transition-colors">Contact</a>
          </div>

          <Button size="sm" className="hidden md:flex bg-primary hover:bg-primary/90 text-white font-medium rounded-full px-6">
            Log In
          </Button>

          {/* Mobile Menu */}
          <div className="md:hidden">
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="text-gray-800">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px]">
                <div className="flex flex-col gap-6 mt-8">
                  <a href="#" className="text-lg font-medium">Home</a>
                  <a href="#experiences" className="text-lg font-medium">Experiences</a>
                  <a href="#transfers" className="text-lg font-medium">Transfers</a>
                  <a href="#contact" className="text-lg font-medium">Contact</a>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white rounded-full">
                    Log In
                  </Button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </div>
    </motion.nav>
  );
}
