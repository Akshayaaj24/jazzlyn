import { motion } from "framer-motion";
import jazzz from "@/assets/jazzz.jpg";
import joel from "@/assets/joel.jpg";
import joylin from "@/assets/joylin.jpg";
import { playHover } from "@/lib/sounds";

const profiles = [
  { name: "Jazzz", img: jazzz, primary: true },
  { name: "Joel", img: joel },
  { name: "Joylin", img: joylin },
];

export function ProfileSelector({ onSelect }: { onSelect: (name: string) => void }) {
  return (
    <motion.div
      key="profiles"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-40 flex flex-col items-center justify-center bg-gradient-to-b from-black via-[#0a0a0a] to-black px-6"
    >
      <motion.h2
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.5 }}
        className="mb-12 text-3xl md:text-6xl font-light text-white tracking-wide"
      >
        Who's Watching?
      </motion.h2>

      <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10">
        {profiles.map((p, i) => (
          <motion.button
            key={p.name}
            initial={{ y: 30, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 + i * 0.12, duration: 0.5 }}
            whileHover={{ scale: 1.08 }}
            onMouseEnter={playHover}
            onClick={() => onSelect(p.name)}
            className="group flex flex-col items-center gap-3 outline-none"
          >
            <div className="relative w-32 h-32 md:w-44 md:h-44 rounded-md overflow-hidden ring-0 group-hover:ring-4 ring-white transition-all duration-300">
              <img
                src={p.img}
                alt={p.name}
                className="w-full h-full object-cover"
              />
              {p.primary && (
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
              )}
            </div>
            <span className="text-base md:text-xl text-neutral-400 group-hover:text-white transition-colors">
              {p.name}
            </span>
          </motion.button>
        ))}
      </div>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-16 text-sm text-neutral-500 tracking-widest uppercase"
      >
        Manage Profiles
      </motion.p>
    </motion.div>
  );
}