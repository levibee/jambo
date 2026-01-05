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
import { Clock, MapPin, TrendingUp, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

const featuredSafaris = [
  {
    title: "Maasai Mara Migration",
    price: "1,250",
    image: "https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80&w=800",
    tag: "Popular",
    slug: "maasai-mara-great-migration"
  },
  {
    title: "Luxury Serengeti Trail",
    price: "4,500",
    image: "https://images.unsplash.com/photo-1493246507139-91e8bef99c02?auto=format&fit=crop&q=80&w=800",
    tag: "Luxury",
    slug: "luxury-serengeti-mara"
  }
];

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground font-sans selection:bg-primary selection:text-primary-foreground overflow-x-hidden">
      <Navbar />
      <main>
        <div className="relative">
          <Hero />
          <Stats />
        </div>

        {/* Featured Safaris Section */}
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

        <Experiences />
        <HowItWorks />
        <WhyChoose />
        <EarnIncome />
      </main>
      <Footer />
      <FloatingCTA />
    </div>
  );
}
