import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Clock, MapPin } from "lucide-react";

import imgNairobi from "@assets/generated_images/nairobi_national_park_with_city_skyline_in_background.png";
import imgKarura from "@assets/generated_images/karura_forest_waterfall_and_hiking_trail.png";
import imgKibera from "@assets/generated_images/kibera_street_art_and_vibrant_culture.png";
import imgCoffee from "@assets/generated_images/coffee_roasting_experience_close_up.png";
import imgGiraffe from "@assets/generated_images/giraffe_centre_nairobi_feeding_a_giraffe.png";
import imgFood from "@assets/generated_images/nairobi_street_food_roasting_maize.png";

const experiences = [
  {
    image: imgNairobi,
    title: "Nairobi National Park Morning Safari",
    location: "Nairobi",
    duration: "5 hrs",
    description: "See lions, giraffes, and rhinos against the Nairobi skyline in this guided sunrise safari.",
    price: 90,
  },
  {
    image: imgKarura,
    title: "Karura Forest Hiking & Picnic",
    location: "Nairobi",
    duration: "4 hrs",
    description: "Cycle through Karura Forest, visit the waterfalls, and explore scenic trails.",
    price: 25,
  },
  {
    image: imgKibera,
    title: "Kibera Street Art & Culture Walk",
    location: "Nairobi",
    duration: "3 hrs",
    description: "Explore the art and stories of Kibera with local guides and artists.",
    price: 30,
  },
  {
    image: imgCoffee,
    title: "Coffee Farm & Roasting Experience",
    location: "Kiambu",
    duration: "4 hrs",
    description: "Visit a local coffee estate, learn about growing and roasting coffee, and enjoy a fresh cup.",
    price: 40,
  },
  {
    image: imgGiraffe,
    title: "Giraffe Centre & Elephant Orphanage",
    location: "Karen, Nairobi",
    duration: "4 hrs",
    description: "Get up close with rescued elephants and giraffes while learning about wildlife conservation.",
    price: 45,
  },
  {
    image: imgFood,
    title: "Nairobi Street Food Safari",
    location: "Nairobi",
    duration: "3 hrs",
    description: "Taste Nairobi's best loved street foods from mutura to viazi karai on a guided evening tour.",
    price: 25,
  },
];

export function Experiences() {
  return (
    <section id="experiences" className="py-24 bg-background relative">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Featured Experiences</h2>
            <p className="text-muted-foreground text-lg">Discover authentic Kenyan experiences.</p>
          </div>
          <Button variant="outline" className="hidden md:flex border-white/10 text-white hover:bg-white/5 hover:text-white">View all</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-card border border-white/5 rounded-2xl overflow-hidden hover:border-primary/50 transition-all duration-300 group hover:shadow-2xl hover:shadow-primary/5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10 opacity-60" />
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                />
                <div className="absolute top-4 right-4 z-20 bg-background/80 backdrop-blur-md px-3 py-1 rounded-full text-xs font-bold text-primary border border-white/10">
                  Best Seller
                </div>
              </div>
              <div className="p-6">
                <h3 className="font-bold text-xl text-white mb-3 group-hover:text-primary transition-colors line-clamp-1">{exp.title}</h3>
                
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-4 h-4 text-primary" /> {exp.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-4 h-4 text-primary" /> {exp.duration}
                  </div>
                </div>

                <p className="text-sm text-white/60 mb-6 line-clamp-2 leading-relaxed">
                  {exp.description}
                </p>

                <div className="flex items-center justify-between mt-auto pt-4 border-t border-white/5">
                  <div className="text-sm">
                    <span className="text-muted-foreground">From </span>
                    <span className="font-bold text-white text-xl">${exp.price}</span>
                    <span className="text-muted-foreground"> /person</span>
                  </div>
                  <Button size="sm" className="bg-white/5 hover:bg-primary hover:text-primary-foreground text-white border border-white/10 transition-all rounded-full px-6">
                    Book Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-12 text-center md:hidden">
          <Button variant="outline" className="w-full border-white/10 text-white hover:bg-white/5">View all</Button>
        </div>
      </div>
    </section>
  );
}
