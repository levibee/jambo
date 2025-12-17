import { motion } from "framer-motion";

const stats = [
  { value: "1,100+", label: "Successful Trips" },
  { value: "100+", label: "Verified Drivers" },
  { value: "4.9/5", label: "Customer Rating" },
  { value: "99.8%", label: "On-Time Arrivals" },
];

export function Stats() {
  return (
    <section className="relative z-30 -mt-20 pb-20 px-4">
      <div className="container mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-card/50 backdrop-blur-md p-6 md:p-8 rounded-2xl border border-white/10 shadow-xl hover:border-primary/50 transition-all group"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-white mb-2 group-hover:text-primary transition-colors">{stat.value}</div>
              <div className="text-sm font-medium text-muted-foreground">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
