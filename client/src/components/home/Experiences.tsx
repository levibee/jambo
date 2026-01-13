import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ArrowUpRight, Mountain, Video, Play, Users, Globe } from "lucide-react";
import { Link } from "wouter";

import imgNairobi from "@assets/generated_images/nairobi_national_park_with_city_skyline_in_background.png";
import imgKarura from "@assets/generated_images/karura_forest_waterfall_and_hiking_trail.png";
import imgCoffee from "@assets/generated_images/coffee_roasting_experience_close_up.png";
import imgGiraffe from "@assets/generated_images/giraffe_centre_nairobi_feeding_a_giraffe.png";

const physicalExperiences = [
  {
    image: imgNairobi,
    title: "Nairobi National Park",
    subtitle: "Morning Safari",
    location: "Nairobi",
    duration: "5 hrs",
    price: 90,
    colSpan: "md:col-span-2",
    link: "/adventures"
  },
  {
    image: imgKarura,
    title: "Karura Forest",
    subtitle: "Hiking & Picnic",
    location: "Nairobi",
    duration: "4 hrs",
    price: 25,
    colSpan: "md:col-span-1",
    link: "/adventures"
  },
  {
    image: imgGiraffe,
    title: "Giraffe Centre",
    subtitle: "Wildlife Encounter",
    location: "Karen",
    duration: "4 hrs",
    price: 45,
    colSpan: "md:col-span-1",
    link: "/adventures"
  },
  {
    image: imgCoffee,
    title: "Coffee Farm",
    subtitle: "Roasting Experience",
    location: "Kiambu",
    duration: "4 hrs",
    price: 40,
    colSpan: "md:col-span-2",
    link: "/adventures"
  },
];

const virtualExperiences = [
  {
    title: "Maasai Mara Sunset Safari",
    subtitle: "Live Stream",
    viewers: 1243,
    duration: "Live Now",
    price: 9.99,
    colSpan: "md:col-span-2",
    isLive: true,
    link: "/adventures/virtual"
  },
  {
    title: "Amboseli Elephant Trail",
    subtitle: "Recorded Tour",
    viewers: 5420,
    duration: "45 min",
    price: 4.99,
    colSpan: "md:col-span-1",
    isLive: false,
    link: "/adventures/virtual"
  },
  {
    title: "Lake Nakuru Flamingos",
    subtitle: "4K Experience",
    viewers: 3800,
    duration: "30 min",
    price: 4.99,
    colSpan: "md:col-span-1",
    isLive: false,
    link: "/adventures/virtual"
  },
  {
    title: "Mount Kenya Sunrise",
    subtitle: "Scheduled Stream",
    viewers: 890,
    duration: "Tomorrow 6AM",
    price: 9.99,
    colSpan: "md:col-span-2",
    isLive: false,
    link: "/adventures/virtual"
  },
];

export function Experiences() {
  const [activeTab, setActiveTab] = useState<"physical" | "virtual">("physical");
  
  return (
    <section id="experiences" className="py-32 bg-background relative z-30 -mt-10 rounded-t-[3rem] border-t border-white/5 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.3)]">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-start md:items-end justify-between mb-12 gap-6">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Curated Adventures</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
              Experience the Real <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Magical Kenya</span>
            </h2>
          </div>
          <Link href={activeTab === "physical" ? "/adventures" : "/adventures/virtual"}>
            <Button variant="outline" className="rounded-full px-8 py-6 text-base border-foreground/10 hover:bg-foreground hover:text-background transition-colors">
              View All {activeTab === "physical" ? "Experiences" : "Virtual Tours"}
            </Button>
          </Link>
        </div>

        <div className="flex items-center gap-2 mb-10">
          <button
            onClick={() => setActiveTab("physical")}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
              activeTab === "physical" 
                ? "bg-primary text-white shadow-lg shadow-primary/30" 
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Mountain className="w-5 h-5" />
            Physical Tours
          </button>
          <button
            onClick={() => setActiveTab("virtual")}
            className={`flex items-center gap-3 px-6 py-4 rounded-2xl font-bold transition-all duration-300 ${
              activeTab === "virtual" 
                ? "bg-primary text-white shadow-lg shadow-primary/30" 
                : "bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white"
            }`}
          >
            <Video className="w-5 h-5" />
            Virtual Tours
          </button>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === "physical" ? (
            <motion.div
              key="physical"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {physicalExperiences.map((exp, index) => (
                <Link key={index} href={exp.link} className={`block ${exp.colSpan}`}>
                  <motion.div
                    className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <img 
                      src={exp.image} 
                      alt={exp.title} 
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-80 transition-opacity duration-300 group-hover:opacity-90" />
                    
                    <div className="absolute inset-0 p-8 flex flex-col justify-between">
                      <div className="flex justify-end">
                        <div className="w-12 h-12 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 group-hover:bg-primary group-hover:border-primary transition-colors duration-300">
                          <ArrowUpRight className="w-6 h-6 text-white" />
                        </div>
                      </div>
                      
                      <div className="transform transition-transform duration-300 translate-y-4 group-hover:translate-y-0">
                        <div className="flex items-center gap-3 text-white/70 text-sm mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300 delay-100">
                          <div className="flex items-center gap-1">
                            <MapPin className="w-3 h-3" /> {exp.location}
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {exp.duration}
                          </div>
                        </div>
                        
                        <h3 className="text-3xl font-heading font-bold text-white mb-1">{exp.title}</h3>
                        <p className="text-lg text-white/80 font-light mb-4">{exp.subtitle}</p>
                        
                        <div className="flex items-center gap-2 text-primary font-bold text-xl">
                          from ${exp.price} <span className="text-sm font-normal text-white/50">/ person</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          ) : (
            <motion.div
              key="virtual"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {virtualExperiences.map((exp, index) => (
                <Link key={index} href={exp.link} className={`block ${exp.colSpan}`}>
                  <motion.div
                    className="group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer bg-gradient-to-br from-gray-900 to-gray-800 border border-white/10"
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80')] bg-cover bg-center opacity-40" />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-black/30" />
                    
                    <div className="absolute inset-0 p-8 flex flex-col justify-between relative z-10">
                      <div className="flex justify-between items-start">
                        {exp.isLive && (
                          <div className="flex items-center gap-2 bg-red-500 text-white px-4 py-2 rounded-full font-bold text-sm animate-pulse">
                            <span className="w-2 h-2 bg-white rounded-full" />
                            LIVE
                          </div>
                        )}
                        <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm ml-auto">
                          <Users className="w-4 h-4" /> {exp.viewers.toLocaleString()}
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center gap-3 text-white/70 text-sm mb-3">
                          <div className="flex items-center gap-1">
                            <Globe className="w-3 h-3" /> Worldwide Access
                          </div>
                          <div className="flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {exp.duration}
                          </div>
                        </div>
                        
                        <h3 className="text-3xl font-heading font-bold text-white mb-1">{exp.title}</h3>
                        <p className="text-lg text-white/80 font-light mb-4">{exp.subtitle}</p>
                        
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2 text-primary font-bold text-xl">
                            ${exp.price} <span className="text-sm font-normal text-white/50">/ access</span>
                          </div>
                          <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center group-hover:scale-110 transition-transform shadow-lg shadow-primary/30">
                            <Play className="w-6 h-6 text-white fill-white ml-1" />
                          </div>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </Link>
              ))}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
