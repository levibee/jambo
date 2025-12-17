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
    <section id="experiences" className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Experiences</h2>
            <p className="text-gray-500">Discover authentic Kenyan experiences.</p>
          </div>
          <Button variant="outline" className="hidden md:flex">View all</Button>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {experiences.map((exp, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-xl transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="relative h-56 overflow-hidden">
                <img 
                  src={exp.image} 
                  alt={exp.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
              </div>
              <div className="p-6">
                <h3 className="font-bold text-lg text-gray-900 mb-3 group-hover:text-primary transition-colors line-clamp-1">{exp.title}</h3>
                
                <div className="flex items-center gap-4 text-xs text-gray-500 mb-4">
                  <div className="flex items-center gap-1">
                    <MapPin className="w-3 h-3" /> {exp.location}
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock className="w-3 h-3" /> {exp.duration}
                  </div>
                </div>

                <p className="text-sm text-gray-600 mb-6 line-clamp-2">
                  {exp.description}
                </p>

                <div className="flex items-center justify-between mt-auto">
                  <div className="text-sm">
                    <span className="text-gray-500">From </span>
                    <span className="font-bold text-primary text-lg">${exp.price}</span>
                    <span className="text-gray-500"> /person</span>
                  </div>
                  <Button size="sm" className="bg-primary hover:bg-primary/90 text-white rounded-md px-6">
                    Book Now
                  </Button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 text-center md:hidden">
          <Button variant="outline" className="w-full">View all</Button>
        </div>
      </div>
    </section>
  );
}
