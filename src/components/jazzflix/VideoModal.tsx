import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { useEffect, useRef } from "react";
import hero from "@/assets/hero.jpg";

export function VideoModal({ open, onClose }: { open: boolean; onClose: () => void }) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    if (open && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().catch(() => {});
    } else if (!open && videoRef.current) {
      videoRef.current.pause();
    }
  }, [open]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] bg-black flex items-center justify-center"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/60 hover:bg-primary text-white flex items-center justify-center transition"
            aria-label="Close"
          >
            <X size={22} />
          </button>
          <video
            ref={videoRef}
            className="w-full h-full object-contain"
            controls
            playsInline
            poster={hero}
            // Royalty-free Big Buck Bunny placeholder — replace with your birthday video URL
            src="https://commondatastorage.googleapis.com/gtv-videos-bucket/sample/BigBuckBunny.mp4"
          />
          <div className="absolute bottom-6 left-6 text-white pointer-events-none">
            <p className="text-xs uppercase tracking-widest text-primary">Now Playing</p>
            <h2 className="text-2xl font-bold">Happy Birthday Jazzz</h2>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}