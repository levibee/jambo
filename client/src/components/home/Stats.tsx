import { motion } from "framer-motion";

const stats = [
  { value: "1,100+", label: "Successful Trips" },
  { value: "100+", label: "Verified Drivers" },
  { value: "4.9/5", label: "Customer Rating" },
  { value: "99.8%", label: "On-Time Arrivals" },
];

export function Stats() {
  return (
    <section className="bg-white py-16 border-b border-gray-100">
      <div className="container mx-auto px-4">
        <div className="text-center mb-10">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Trusted by Thousands</h2>
          <p className="text-gray-500">Your reliable partner for airport transfers and experiences.</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              className="bg-gray-50 p-8 rounded-xl text-center border border-gray-100 hover:border-primary/20 hover:shadow-lg transition-all"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
            >
              <div className="text-3xl md:text-4xl font-bold text-primary mb-2">{stat.value}</div>
              <div className="text-sm font-medium text-gray-600">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
