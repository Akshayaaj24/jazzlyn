import { motion } from "framer-motion";
import { Play, Info, X } from "lucide-react";
import { useRef, useState } from "react";
import hero from "@/assets/hero.mp4";

export function HeroBanner({
  onMoreInfo,
}: {
  onMoreInfo: () => void;
}) {
  const [showPlayer, setShowPlayer] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);

  const handlePlay = () => {
    setShowPlayer(true);

    setTimeout(() => {
      videoRef.current?.play();
    }, 100);
  };

  return (
    <>
      <section className="relative h-[100svh] w-full overflow-hidden">
        {/* Background Hero Video */}
        <motion.video
          src={hero}
          autoPlay
          muted
          loop
          playsInline
          initial={{ scale: 1.15, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 2.5, ease: "easeOut" }}
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Netflix Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/60 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />

        {/* Hero Content */}
        <motion.div
          initial={{ y: 40, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="absolute bottom-[18%] left-4 md:left-12 max-w-2xl z-10"
        >
          <div className="mb-3 flex items-center gap-2 text-xs md:text-sm tracking-widest uppercase text-red-500 font-semibold">
            <span>★ JAZZZFLIX ORIGINAL</span>
          </div>

          <h1
            className="text-4xl md:text-7xl font-black text-white leading-none mb-4"
            style={{
              fontFamily: "'Bebas Neue', 'Impact', sans-serif",
              letterSpacing: "0.02em",
            }}
          >
            HAPPY BIRTHDAY
            <br />
            JAZZZ
          </h1>

          <p className="text-xs md:text-sm text-neutral-300 mb-3">
            Birthday Special • Fantasy • 2025 • 1st Birthday Edition
          </p>

          <p className="text-sm md:text-lg text-neutral-200 mb-6 max-w-xl">
            A beautiful soul filled with memories, laughter, happiness, and
            unforgettable moments. Today is a celebration of Jazzz.
          </p>

          {/* Buttons */}
          <div className="flex gap-3">
            <button
              onClick={handlePlay}
              className="flex items-center gap-2 bg-white text-black px-5 md:px-8 py-2.5 md:py-3 rounded font-semibold hover:bg-white/80 transition"
            >
              <Play size={22} fill="currentColor" />
              Play
            </button>

            <button
              onClick={onMoreInfo}
              className="flex items-center gap-2 bg-white/20 backdrop-blur text-white px-5 md:px-8 py-2.5 md:py-3 rounded font-semibold hover:bg-white/30 transition"
            >
              <Info size={22} />
              More Info
            </button>
          </div>
        </motion.div>
      </section>

      {/* Fullscreen Video Player */}
      {showPlayer && (
        <div className="fixed inset-0 z-[999] bg-black flex items-center justify-center">
          {/* Close Button */}
          <button
            onClick={() => setShowPlayer(false)}
            className="absolute top-6 right-6 z-50 bg-black/70 p-3 rounded-full text-white hover:bg-black"
          >
            <X size={28} />
          </button>

          {/* Video */}
          <video
            ref={videoRef}
            src={hero}
            controls
            autoPlay
            className="w-full h-full object-contain bg-black"
          />
        </div>
      )}
    </>
  );
}