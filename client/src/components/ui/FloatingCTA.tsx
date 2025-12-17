import { motion } from "framer-motion";
import { MessageCircle, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";

export function FloatingCTA() {
  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-4">
      <motion.a
        href="https://wa.me/1234567890"
        target="_blank"
        rel="noopener noreferrer"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1 }}
        whileHover={{ scale: 1.1 }}
      >
        <Button 
          size="icon" 
          className="w-14 h-14 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-white shadow-lg shadow-green-500/20"
        >
          <MessageCircle className="w-7 h-7" />
        </Button>
      </motion.a>

      <motion.a
        href="tel:+1234567890"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 260, damping: 20, delay: 1.1 }}
        whileHover={{ scale: 1.1 }}
      >
        <div className="relative">
           <span className="absolute -inset-1 rounded-full bg-primary/30 animate-ping"></span>
           <Button 
            size="icon" 
            className="relative w-14 h-14 rounded-full bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg shadow-primary/30"
          >
            <Phone className="w-6 h-6" />
          </Button>
        </div>
      </motion.a>
    </div>
  );
}
