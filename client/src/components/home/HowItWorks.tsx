import { motion } from "framer-motion";
import { Search, CreditCard, Users, Star, ChevronRight } from "lucide-react";

const steps = [
  {
    step: "01",
    title: "Search & Select",
    description: "Enter your details and choose from transfers, safaris, or local experiences.",
    icon: Search,
    bgColor: "bg-blue-500",
    lightBg: "bg-blue-50"
  },
  {
    step: "02",
    title: "Book Securely",
    description: "Pay with M-Pesa, card, or PayPal. Get instant confirmation.",
    icon: CreditCard,
    bgColor: "bg-green-500",
    lightBg: "bg-green-50"
  },
  {
    step: "03",
    title: "Meet & Enjoy",
    description: "Connect with your verified driver or host and enjoy the experience.",
    icon: Users,
    bgColor: "bg-purple-500",
    lightBg: "bg-purple-50"
  },
  {
    step: "04",
    title: "Rate & Review",
    description: "Share your feedback to help improve our community.",
    icon: Star,
    bgColor: "bg-orange-500",
    lightBg: "bg-orange-50"
  }
];

export function HowItWorks() {
  return (
    <section className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <span className="text-orange-500 font-semibold tracking-wide uppercase text-sm mb-3 block">Simple Process</span>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">How It Works</h2>
          <p className="text-gray-600 text-lg max-w-xl mx-auto">Book your perfect Kenyan adventure in just a few simple steps.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((item, index) => (
            <motion.div 
              key={index} 
              className="relative"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
            >
              <div className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 h-full">
                <div className="flex items-start justify-between mb-5">
                  <div className={`w-14 h-14 rounded-xl ${item.bgColor} flex items-center justify-center shadow-md`}>
                    <item.icon className="w-7 h-7 text-white" />
                  </div>
                  <span className="text-4xl font-bold text-gray-100">{item.step}</span>
                </div>
                
                <h3 className="font-bold text-lg text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">
                  {item.description}
                </p>
              </div>
              
              {index < steps.length - 1 && (
                <div className="hidden lg:flex absolute top-1/2 -right-4 transform -translate-y-1/2 z-10 w-8 h-8 rounded-full bg-orange-100 items-center justify-center">
                  <ChevronRight className="w-5 h-5 text-orange-500" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
