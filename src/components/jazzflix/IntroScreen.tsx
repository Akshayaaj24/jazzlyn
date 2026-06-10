import { motion } from "framer-motion";
import { useEffect } from "react";
import { playTaDum, resumeAudio } from "@/lib/sounds";

export function IntroScreen({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    resumeAudio();
    const t1 = setTimeout(() => playTaDum(), 400);
    const t2 = setTimeout(onDone, 3400);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onDone]);

  return (
    <motion.div
      key="intro"
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black overflow-hidden"
    >
      <motion.div
        className="absolute inset-0"
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 0.6, 0] }}
        transition={{ duration: 3, times: [0, 0.4, 1] }}
        style={{
          background:
            "radial-gradient(circle at center, oklch(0.55 0.24 27 / 0.6), transparent 60%)",
        }}
      />
      <motion.h1
        initial={{ scale: 0.6, opacity: 0, letterSpacing: "0.4em" }}
        animate={{ scale: [0.6, 1, 1.15], opacity: [0, 1, 1], letterSpacing: "0.05em" }}
        transition={{ duration: 3, times: [0, 0.5, 1], ease: "easeOut" }}
        className="text-glow-red relative text-6xl md:text-9xl font-black tracking-tight text-primary"
        style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
      >
        JAZZZFLIX
      </motion.h1>
    </motion.div>
  );
}