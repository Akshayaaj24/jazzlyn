import { motion, AnimatePresence } from "framer-motion";
import { X, Play } from "lucide-react";
import hero from "@/assets/hero.mp4";

import mem1 from "@/assets/m1.jpeg";
import mem2 from "@/assets/m2.jpeg";
import mem3 from "@/assets/joel.jpg";
import mem4 from "@/assets/joylin.jpg";

const favoriteThings = [
  "Playing & Smiling",
  "Family Time",
  "Cute Dresses",
  "Photos",
  "Happy Moments",
];

const funFacts = [
  "Steals everyone's heart instantly ❤️",
  "Always camera-ready",
  "Tiny smile, huge happiness",
  "Family's little superstar",
];

const timeline = [
  {
    year: "10 June 2025",
    note: "The world became brighter when Jazzlyn Hannah arrived.",
  },
  {
    year: "First Smiles",
    note: "Bringing joy and happiness to everyone around.",
  },
  {
    year: "Beautiful Memories",
    note: "Precious moments captured forever.",
  },
  {
    year: "Today",
    note: "Celebrating one amazing little princess.",
  },
];

const photos = [mem1, mem2, mem3, mem4];

export function MoreInfoModal({
  open,
  onClose,
  onPlay,
}: {
  open: boolean;
  onClose: () => void;
  onPlay: () => void;
}) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[55] bg-black/85 backdrop-blur-sm overflow-y-auto p-4 md:p-12"
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{
              type: "spring",
              stiffness: 280,
              damping: 28,
            }}
            onClick={(e) => e.stopPropagation()}
            className="relative mx-auto max-w-4xl bg-neutral-950 rounded-lg overflow-hidden shadow-2xl ring-1 ring-white/10"
          >
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-black/70 hover:bg-red-600 text-white flex items-center justify-center"
            >
              <X size={20} />
            </button>

            {/* Video Header */}
            <div className="relative h-64 md:h-96">
              <video
                src={hero}
                autoPlay
                muted
                loop
                playsInline
                className="w-full h-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/30 to-transparent" />

              <div className="absolute bottom-6 left-6 right-6">
                <h2
                  className="text-3xl md:text-5xl font-black text-white mb-3"
                  style={{
                    fontFamily:
                      "'Bebas Neue', 'Impact', sans-serif",
                  }}
                >
                  HAPPY BIRTHDAY JAZZLYN HANNAH
                </h2>

                <button
                  onClick={() => {
                    onClose();
                    onPlay();
                  }}
                  className="flex items-center gap-2 bg-white text-black px-5 py-2 rounded font-semibold hover:bg-white/80"
                >
                  <Play size={18} fill="currentColor" />
                  Play
                </button>
              </div>
            </div>

            {/* Content */}
            <div className="p-6 md:p-10 space-y-8 text-white">

              {/* Intro + Details */}
              <div className="grid md:grid-cols-3 gap-6 text-sm">

                <div className="md:col-span-2 space-y-3">
                  <p className="text-neutral-200 text-base leading-7">
                    Today is a celebration of endless smiles,
                    beautiful memories, love, and happiness.
                    Jazzlyn Hannah has filled every moment
                    with joy and laughter. Here's to many more
                    magical years ahead.
                  </p>

                  <p className="text-red-500 font-semibold text-sm">
                    — With lots of love ❤️
                  </p>
                </div>

                <div className="space-y-2 text-neutral-300">
                  <p>
                    <span className="text-neutral-500">
                      Full Name:
                    </span>{" "}
                    Jazzlyn Hannah
                  </p>

                  <p>
                    <span className="text-neutral-500">
                      Born On:
                    </span>{" "}
                    10 June 2025
                  </p>

                  <p>
                    <span className="text-neutral-500">
                      Mother:
                    </span>{" "}
                    Joylin
                  </p>

                  <p>
                    <span className="text-neutral-500">
                      Father:
                    </span>{" "}
                    Joel
                  </p>

                  <p>
                    <span className="text-neutral-500">
                      Genre:
                    </span>{" "}
                    Happiness, Love, Magic
                  </p>

                  <p>
                    <span className="text-neutral-500">
                      Rating:
                    </span>{" "}
                    ⭐ Infinity / 10
                  </p>
                </div>
              </div>

              {/* Favorite Things */}
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Favorite Things
                </h3>

                <div className="flex flex-wrap gap-2">
                  {favoriteThings.map((t) => (
                    <span
                      key={t}
                      className="px-3 py-1 rounded-full bg-white/10 text-sm"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              {/* Fun Facts */}
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Fun Facts
                </h3>

                <ul className="space-y-2 text-sm text-neutral-300">
                  {funFacts.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-red-500">★</span>
                      {f}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Timeline */}
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Birthday Timeline
                </h3>

                <div className="border-l-2 border-red-500/40 pl-4 space-y-3">
                  {timeline.map((t) => (
                    <div key={t.year}>
                      <p className="text-red-500 font-semibold">
                        {t.year}
                      </p>

                      <p className="text-sm text-neutral-300">
                        {t.note}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Photos */}
              <div>
                <h3 className="text-xl font-semibold mb-3">
                  Photo Highlights
                </h3>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  {photos.map((p, i) => (
                    <img
                      key={i}
                      src={p}
                      alt=""
                      loading="lazy"
                      className="aspect-square object-cover rounded-md"
                    />
                  ))}
                </div>
              </div>

            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}