import { motion } from "framer-motion";

export default function NairobiAnimation() {
  return (
    <div className="w-full h-64 bg-primary/5 rounded-2xl flex items-center justify-center border border-primary/10 overflow-hidden">
      <motion.div
        animate={{ 
          scale: [1, 1.1, 1],
          rotate: [0, 5, -5, 0]
        }}
        transition={{ duration: 5, repeat: Infinity }}
        className="text-primary font-bold text-2xl"
      >
        Nairobi Skyline Animation
      </motion.div>
    </div>
  );
}