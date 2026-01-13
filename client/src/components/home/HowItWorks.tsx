import { motion } from "framer-motion";
import { Search, CreditCard, Users, Star, ArrowRight } from "lucide-react";
import bgPattern from "@assets/generated_images/dark_abstract_topographic_map_of_kenya_texture.png";

const steps = [
  {
    step: "1",
    title: "Search & Select",
    description: "Enter your details and choose from transfers, safaris, or local experiences.",
    icon: Search,
    color: "from-blue-500 to-blue-600"
  },
  {
    step: "2",
    title: "Book Securely",
    description: "Pay with M-Pesa, card, or PayPal. Get instant confirmation.",
    icon: CreditCard,
    color: "from-green-500 to-green-600"
  },
  {
    step: "3",
    title: "Meet & Enjoy",
    description: "Connect with your verified driver or host and enjoy the experience.",
    icon: Users,
    color: "from-purple-500 to-purple-600"
  },
  {
    step: "4",
    title: "Rate & Review",
    description: "Share your feedback to help improve our community.",
    icon: Star,
    color: "from-orange-500 to-orange-600"
  }
];

export function HowItWorks() {
  return (
    <section className="py-24 bg-gradient-to-b from-gray-900 to-gray-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <img src={bgPattern} alt="" className="w-full h-full object-cover" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-primary font-bold tracking-widest uppercase text-sm mb-4 block">Simple Process</span>
          <h2 className="text-4xl md:text-5xl font-heading font-bold text-white mb-4">How It Works</h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">Book your perfect Kenyan adventure in just a few simple steps.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((item, index) => (
            <motion.div 
              key={index} 
              className="relative group"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="bg-white/5 backdrop-blur-sm p-8 rounded-3xl border border-white/10 hover:border-primary/40 transition-all duration-300 hover:bg-white/10 h-full">
                <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mb-6 shadow-lg transform group-hover:scale-110 transition-transform duration-300`}>
                  <item.icon className="w-8 h-8 text-white" />
                </div>
                
                <div className="flex items-center gap-3 mb-4">
                  <span className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold text-sm flex items-center justify-center">
                    {item.step}
                  </span>
                  <h3 className="font-bold text-xl text-white">{item.title}</h3>
                </div>
                
                <p className="text-gray-400 leading-relaxed">
                  {item.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-10">
                  <ArrowRight className="w-6 h-6 text-primary/40" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
