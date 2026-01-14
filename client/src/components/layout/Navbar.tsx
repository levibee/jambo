import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Menu, X, Download, Smartphone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { ModeToggle } from "@/components/ui/mode-toggle";
import { motion, useScroll, useMotionValueEvent } from "framer-motion";
import { useTheme } from "next-themes";
import { usePwaInstall } from "@/hooks/use-pwa-install";
import logoDark from "@/assets/logo-dark.png";
import logoLight from "@/assets/logo-light.png";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const { scrollY } = useScroll();
  const { theme, resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const { canShowInstallPrompt, isIOS, isInstalled, promptInstall } = usePwaInstall();

  useEffect(() => {
    setMounted(true);
  }, []);

  useMotionValueEvent(scrollY, "change", (latest) => {
    setScrolled(latest > 20);
  });

  // Dark logo for light mode, light logo for dark mode
  const currentLogo = mounted && (resolvedTheme === 'dark') ? logoLight : logoDark;

  return (
    <div className="fixed top-6 left-0 right-0 z-50 flex justify-center pointer-events-none px-4">
      <motion.nav
        className={`pointer-events-auto transition-all duration-500 ease-out border backdrop-blur-xl
          ${scrolled 
            ? "w-full max-w-5xl rounded-full bg-background/70 border-white/10 shadow-2xl py-3 px-6" 
            : "w-full max-w-7xl rounded-3xl bg-background/40 border-transparent py-5 px-8"
          }`}
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, type: "spring", stiffness: 100 }}
      >
        <div className="flex items-center justify-between">
          <Link href="/">
            <div className="flex items-center gap-3 group cursor-pointer pointer-events-auto">
              <div className="relative w-10 h-10 overflow-hidden rounded-xl flex items-center justify-center transform transition-transform group-hover:scale-110">
                <img src={currentLogo} alt="Jambo Xpress Logo" className="w-full h-full object-contain" />
              </div>
              <span className={`font-heading font-bold text-xl tracking-tight transition-colors ${scrolled ? "text-foreground" : "text-white"}`}>
                Jambo<span className="text-primary">Xpress</span>
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center gap-2 bg-background/50 rounded-full p-1.5 border border-white/5 backdrop-blur-md">
            <Link href="/">
              <span className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-background/80 transition-all duration-300 cursor-pointer">
                Home
              </span>
            </Link>
            <Link href="/transfers">
              <span className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-background/80 transition-all duration-300 cursor-pointer">
                Transfers
              </span>
            </Link>
            <Link href="/adventures">
              <span className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-background/80 transition-all duration-300 cursor-pointer">
                Experiences
              </span>
            </Link>
            <Link href="/safaris">
              <span className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-background/80 transition-all duration-300 cursor-pointer">
                Safaris
              </span>
            </Link>
            <Link href="/about">
              <span className="px-5 py-2 rounded-full text-sm font-medium text-foreground/80 hover:text-foreground hover:bg-background/80 transition-all duration-300 cursor-pointer">
                About
              </span>
            </Link>
          </div>
          
          <div className="hidden md:flex items-center gap-3">
            <ModeToggle />
            <Link href="/login">
              <Button className="rounded-full bg-primary hover:bg-primary/90 text-primary-foreground font-bold px-8 shadow-lg shadow-primary/25 hover:shadow-primary/40 transition-all hover:scale-105">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Mobile Menu */}
          <div className="md:hidden flex items-center gap-3">
            <ModeToggle />
            <Sheet>
              <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full bg-background/20 backdrop-blur-md text-foreground hover:bg-background/40">
                  <Menu className="w-5 h-5" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[90%] sm:w-[350px] border-l-white/10 bg-background/95 backdrop-blur-2xl p-0">
                <div className="flex flex-col h-full p-8">
                  <div className="flex items-center justify-between mb-12">
                     <div className="flex items-center gap-2">
                      <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center">
                        <img src={currentLogo} alt="Logo" className="w-6 h-6 object-contain" />
                      </div>
                      <span className="font-heading font-bold text-2xl">
                        Jambo<span className="text-primary">Xpress</span>
                      </span>
                    </div>
                  </div>
                  
                  <nav className="flex flex-col gap-2">
                    <Link href="/">
                      <span className="text-3xl font-heading font-bold text-foreground/60 hover:text-primary transition-colors py-2 cursor-pointer">Home</span>
                    </Link>
                    <Link href="/transfers">
                      <span className="text-3xl font-heading font-bold text-foreground/60 hover:text-primary transition-colors py-2 cursor-pointer">Transfers</span>
                    </Link>
                    <Link href="/adventures">
                      <span className="text-3xl font-heading font-bold text-foreground/60 hover:text-primary transition-colors py-2 cursor-pointer">Experiences</span>
                    </Link>
                    <Link href="/safaris">
                      <span className="text-3xl font-heading font-bold text-foreground/60 hover:text-primary transition-colors py-2 cursor-pointer">Safaris</span>
                    </Link>
                    <Link href="/about">
                      <span className="text-3xl font-heading font-bold text-foreground/60 hover:text-primary transition-colors py-2 cursor-pointer">About</span>
                    </Link>
                  </nav>

                  <div className="mt-auto space-y-4">
                    {!isInstalled && (canShowInstallPrompt ? (
                      <Button 
                        onClick={promptInstall}
                        className="w-full h-14 rounded-2xl bg-gradient-to-r from-primary to-orange-500 hover:from-primary/90 hover:to-orange-500/90 text-primary-foreground font-bold text-lg shadow-xl shadow-primary/20 flex items-center justify-center gap-2"
                      >
                        <Download className="w-5 h-5" />
                        Install App
                      </Button>
                    ) : isIOS ? (
                      <div className="bg-muted/50 rounded-2xl p-4 text-center">
                        <p className="text-sm text-muted-foreground flex items-center justify-center gap-2">
                          <Smartphone className="w-4 h-4" />
                          Tap Share → "Add to Home Screen"
                        </p>
                      </div>
                    ) : null)}
                    <Link href="/login">
                      <Button className="w-full h-14 rounded-2xl bg-primary hover:bg-primary/90 text-primary-foreground font-bold text-lg shadow-xl shadow-primary/20">
                        Sign In
                      </Button>
                    </Link>
                  </div>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </motion.nav>
    </div>
  );
}
