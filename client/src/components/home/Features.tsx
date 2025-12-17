import { ShieldCheck, Clock, Gem, CreditCard } from "lucide-react";
import { motion } from "framer-motion";

const features = [
  {
    icon: ShieldCheck,
    title: "Safe & Reliable",
    description: "Fully licensed, insured vehicles and professional vetted chauffeurs for your peace of mind."
  },
  {
    icon: Clock,
    title: "Always On Time",
    description: "Real-time flight tracking means we are there when you land, no matter if your flight is early or delayed."
  },
  {
    icon: Gem,
    title: "Premium Comfort",
    description: "Experience the ultimate luxury in our fleet of high-end Mercedes-Benz vehicles."
  },
  {
    icon: CreditCard,
    title: "Fixed Pricing",
    description: "Transparent all-inclusive rates. No hidden fees, no surge pricing, pay securely online."
  }
];

export function Features() {
  return (
    <section id="services" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-4">Why Choose Tangerine?</h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We don't just transport you; we provide a seamless travel experience tailored to your needs.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              className="group p-8 rounded-2xl bg-card border border-white/5 hover:border-primary/50 transition-all duration-300 relative overflow-hidden"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
