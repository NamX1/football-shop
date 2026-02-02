import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle, X } from "lucide-react";
import { useEffect } from "react";

interface ToastProps {
  message: string | null;
  onClose: () => void;
}

export default function Toast({ message, onClose }: ToastProps) {
  // Auto close setelah 3 detik
  useEffect(() => {
    if (message) {
      const timer = setTimeout(() => {
        onClose();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  return (
    <AnimatePresence>
      {message && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.95 }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-8 right-8 z-10000 flex items-center gap-4 bg-zinc-900/90 backdrop-blur-md border border-zinc-800 pr-4 pl-4 py-4 rounded-xl shadow-2xl min-w-75"
        >
          {/* Icon Sukses */}
          <div className="shrink-0">
            <CheckCircle className="w-6 h-6 text-emerald-500" />
          </div>

          {/* Text Content */}
          <div className="flex-1">
            <h4 className="text-sm font-bold text-white">Reminder Set!</h4>
            <p className="text-xs text-zinc-400 mt-0.5">{message}</p>
          </div>

          {/* Tombol Close Manual */}
          <button 
            onClick={onClose}
            className="p-1 hover:bg-zinc-800 rounded-full transition-colors group"
          >
            <X className="w-4 h-4 text-zinc-500 group-hover:text-white" />
          </button>
          
          {/* Garis Progress di bawah (Opsional, cosmetic) */}
          <motion.div 
            initial={{ width: "100%" }}
            animate={{ width: "0%" }}
            transition={{ duration: 3, ease: "linear" }}
            className="absolute bottom-0 left-0 h-0.5 bg-emerald-500/50"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}