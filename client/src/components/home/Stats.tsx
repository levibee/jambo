import { motion } from "framer-motion";

const stats = [
  { value: "1.1k", label: "Trips" },
  { value: "4.9", label: "Rating" },
  { value: "100+", label: "Drivers" },
  { value: "24/7", label: "Support" },
];

export function Stats() {
  return (
    <div className="hidden md:flex absolute bottom-0 right-0 p-10 z-40">
      <div className="flex gap-4">
        {stats.map((stat, index) => (
          <motion.div
            key={index}
            className="w-32 h-32 rounded-2xl bg-black/40 backdrop-blur-xl border border-white/10 flex flex-col items-center justify-center group hover:bg-primary hover:border-primary transition-colors cursor-default"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 1 + (index * 0.1) }}
          >
            <span className="text-3xl font-bold text-white mb-1">{stat.value}</span>
            <span className="text-xs uppercase tracking-wider text-white/60 group-hover:text-white/90">{stat.label}</span>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
