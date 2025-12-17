import { motion } from "framer-motion";
import { Check, User, Briefcase } from "lucide-react";
import fleetImage from "@assets/generated_images/luxury_fleet_of_black_transport_vehicles_in_studio.png";
import { Button } from "@/components/ui/button";

const vehicles = [
  {
    name: "Business Class",
    model: "Mercedes-Benz E-Class",
    passengers: 3,
    luggage: 2,
    price: "From $85",
    features: ["Free Wifi", "Bottled Water", "Leather Seats"]
  },
  {
    name: "First Class",
    model: "Mercedes-Benz S-Class",
    passengers: 3,
    luggage: 2,
    price: "From $120",
    features: ["Reclining Seats", "Privacy Glass", "Premium Sound"]
  },
  {
    name: "Business Van",
    model: "Mercedes-Benz V-Class",
    passengers: 7,
    luggage: 7,
    price: "From $110",
    features: ["Conference Seating", "Extra Legroom", "Child Seats Available"]
  }
];

export function Fleet() {
  return (
    <section id="fleet" className="py-24 bg-muted/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Our Premium Fleet</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Choose from our range of luxury vehicles for any occasion.
          </p>
        </div>

        {/* Fleet Image Showcase */}
        <motion.div 
          className="rounded-3xl overflow-hidden mb-16 relative shadow-2xl"
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent z-10" />
          <img src={fleetImage} alt="Luxury Fleet" className="w-full h-[400px] md:h-[600px] object-cover hover:scale-105 transition-transform duration-700" />
          <div className="absolute bottom-8 left-8 md:bottom-12 md:left-12 z-20">
            <h3 className="text-3xl font-bold text-white mb-2">Immaculate Presentation</h3>
            <p className="text-white/80 max-w-md">Every vehicle is meticulously cleaned and maintained to the highest standards.</p>
          </div>
        </motion.div>

        {/* Vehicle Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {vehicles.map((vehicle, index) => (
            <motion.div
              key={index}
              className="bg-card rounded-2xl overflow-hidden border border-white/5 hover:border-primary/50 transition-all group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
            >
              <div className="p-8">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <span className="text-primary font-bold text-sm uppercase tracking-wider">{vehicle.name}</span>
                    <h3 className="text-2xl font-bold text-white mt-1">{vehicle.model}</h3>
                  </div>
                </div>

                <div className="flex gap-4 mb-6 text-sm text-muted-foreground">
                  <div className="flex items-center gap-1">
                    <User className="w-4 h-4" /> {vehicle.passengers}
                  </div>
                  <div className="flex items-center gap-1">
                    <Briefcase className="w-4 h-4" /> {vehicle.luggage}
                  </div>
                </div>

                <ul className="space-y-3 mb-8">
                  {vehicle.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/80">
                      <div className="w-5 h-5 rounded-full bg-primary/10 flex items-center justify-center">
                        <Check className="w-3 h-3 text-primary" />
                      </div>
                      {feature}
                    </li>
                  ))}
                </ul>

                <Button className="w-full bg-white/5 hover:bg-primary hover:text-primary-foreground text-white border border-white/10 hover:border-transparent transition-all">
                  Select Vehicle
                </Button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
