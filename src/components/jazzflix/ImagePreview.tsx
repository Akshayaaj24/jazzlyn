import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";

export function ImagePreview({ src, onClose }: { src: string | null; onClose: () => void }) {
  return (
    <AnimatePresence>
      {src && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[65] bg-black/95 flex items-center justify-center p-4"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-black/60 hover:bg-primary text-white flex items-center justify-center"
          >
            <X size={20} />
          </button>
          <motion.img
            initial={{ scale: 0.9 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0.9 }}
            src={src}
            alt=""
            className="max-w-full max-h-full object-contain rounded-md shadow-2xl"
          />
        </motion.div>
      )}
    </AnimatePresence>
  );
}