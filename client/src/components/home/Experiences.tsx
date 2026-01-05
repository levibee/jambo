import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { MapPin, Clock, ArrowUpRight } from "lucide-react";

import imgNairobi from "@assets/generated_images/nairobi_national_park_with_city_skyline_in_background.png";
import imgKarura from "@assets/generated_images/karura_forest_waterfall_and_hiking_trail.png";
import imgKibera from "@assets/generated_images/kibera_street_art_and_vibrant_culture.png";
import imgCoffee from "@assets/generated_images/coffee_roasting_experience_close_up.png";
import imgGiraffe from "@assets/generated_images/giraffe_centre_nairobi_feeding_a_giraffe.png";
import imgFood from "@assets/generated_images/nairobi_street_food_roasting_maize.png";

const experiences = [
  {
    image: imgNairobi,
    title: "Nairobi National Park",
    subtitle: "Morning Safari",
    location: "Nairobi",
    duration: "5 hrs",
    price: 90,
    colSpan: "md:col-span-2",
  },
  {
    image: imgKarura,
    title: "Karura Forest",
    subtitle: "Hiking & Picnic",
    location: "Nairobi",
    duration: "4 hrs",
    price: 25,
    colSpan: "md:col-span-1",
  },
  {
    image: imgGiraffe,
    title: "Giraffe Centre",
    subtitle: "Wildlife Encounter",
    location: "Karen",
    duration: "4 hrs",
    price: 45,
    colSpan: "md:col-span-1",
  },
  {
    image: imgCoffee,
    title: "Coffee Farm",
    subtitle: "Roasting Experience",
    location: "Kiambu",
    duration: "4 hrs",
    price: 40,
    colSpan: "md:col-span-2",
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="py-32 bg-background relative z-30 -mt-10 rounded-t-[3rem] border-t border-white/5 shadow-[0_-20px_40px_-15px_rgba(0,0,0,0.3)]">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-16">
          <div className="max-w-2xl">
            <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Curated Adventures</span>
            <h2 className="text-4xl md:text-6xl font-heading font-bold text-foreground mb-6">
              Experience the Real <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400">Magical Kenya</span>
            </h2>
          </div>
          <Button variant="outline" className="hidden md:flex rounded-full px-8 py-6 text-base border-foreground/10 hover:bg-foreground hover:text-background transition-colors">
            View All Experiences
          </Button>
        </div>

        {/* Bento Grid Layout */}
        <div className="grid md:grid-cols-3 gap-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className={`group relative h-[400px] rounded-3xl overflow-hidden cursor-pointer ${exp.colSpan}`}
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
          ))}
        </div>
      </div>
    </section>
  );
}
