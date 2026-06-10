import { motion } from "framer-motion";
import { useRef } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { playHover } from "@/lib/sounds";

/* ---------------- Favorite Memories ---------------- */
import f1 from "@/assets/f1.jpg";
import f2 from "@/assets/f2.jpeg";
import f3 from "@/assets/f3.jpg";
import f4 from "@/assets/f4.jpeg";
import f5 from "@/assets/f5.jpeg";
import f6 from "@/assets/f6.jpeg";

/* ---------------- Memories Together ---------------- */
import mt1 from "@/assets/mt1.jpg";
import mt2 from "@/assets/mt2.jpeg";
import mt3 from "@/assets/mt3.jpeg";
import mt4 from "@/assets/mt4.jpeg";
import mt5 from "@/assets/mt5.jpeg";
import mt6 from "@/assets/mt6.jpeg";

/* ---------------- Jazz Collection ---------------- */
import m001 from "@/assets/m001.jpeg";
import m002 from "@/assets/m002.jpeg";
import m1 from "@/assets/m1.jpeg";
import m2 from "@/assets/m2.jpeg";
import m3 from "@/assets/m3.jpeg";
import m4 from "@/assets/m4.jpeg";
import m5 from "@/assets/m5.jpeg";
import m6 from "@/assets/m6.jpeg";

/* ---------------- My Family ---------------- */
import mf1 from "@/assets/mf1.jpeg";
import mf2 from "@/assets/mf2.jpeg";
import mf3 from "@/assets/mf3.jpeg";
import mf4 from "@/assets/mf4.jpeg";
import mf5 from "@/assets/mf5.jpeg";
import mf6 from "@/assets/mf6.jpeg";

/* ---------------- Collections ---------------- */
const jazzCollection = [
  m001,
  m002,
  m1,
  m2,
  m3,
  m4,
  m5,
  m6,
];

/* ---------------- Rows ---------------- */
const rows = [
  {
    title: "Memories Together",
    items: [
      { img: mt1, title: "Beautiful Memories" },
      { img: mt2, title: "Sweet Moments" },
      { img: mt3, title: "Together Forever" },
      { img: mt4, title: "Little Smiles" },
      { img: mt5, title: "Pure Happiness" },
      { img: mt6, title: "Unforgettable Day" },
    ],
  },

  {
    title: "Favorite Memories",
    items: [
      { img: f1, title: "Happy Vibes" },
      { img: f2, title: "Cute Memories" },
      { img: f3, title: "Smile of Joy" },
      { img: f4, title: "Golden Moment" },
      { img: f5, title: "Lovely Together" },
      { img: f6, title: "Best Day Ever" },
    ],
  },

  {
    title: "Jazz Collection",
    items: jazzCollection.map((img, i) => ({
      img,
      title: `Jazz Story ${i + 1}`,
    })),
  },

  {
    title: "My Family",
    items: [
      { img: mf1, title: "Family Love" },
      { img: mf2, title: "Together Forever" },
      { img: mf3, title: "Special Moments" },
      { img: mf4, title: "Family Happiness" },
      { img: mf5, title: "Beautiful Bond" },
      { img: mf6, title: "Our Memories" },
    ],
  },
];

/* ---------------- Row Component ---------------- */
function Row({
  title,
  items,
  onOpen,
}: {
  title: string;
  items: { img: string; title: string }[];
  onOpen: (img: string) => void;
}) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    ref.current?.scrollBy({
      left: dir * ref.current.clientWidth * 0.8,
      behavior: "smooth",
    });
  };

  return (
    <section className="relative px-4 md:px-12 my-8 group/row">
      {/* Title */}
      <h3 className="text-lg md:text-2xl font-semibold text-white mb-3">
        {title}
      </h3>

      {/* Left Arrow */}
      <button
        onClick={() => scroll(-1)}
        className="absolute left-0 top-1/2 -translate-y-1/2 z-10 hidden group-hover/row:flex items-center justify-center w-12 h-32 bg-black/50 hover:bg-black/80 text-white"
      >
        <ChevronLeft />
      </button>

      {/* Right Arrow */}
      <button
        onClick={() => scroll(1)}
        className="absolute right-0 top-1/2 -translate-y-1/2 z-10 hidden group-hover/row:flex items-center justify-center w-12 h-32 bg-black/50 hover:bg-black/80 text-white"
      >
        <ChevronRight />
      </button>

      {/* Movie Cards */}
      <div
        ref={ref}
        className="row-scroll flex gap-3 overflow-x-auto pb-2 scroll-smooth no-scrollbar"
      >
        {items.map((it, i) => (
          <motion.button
            key={i}
            whileHover={{
              scale: 1.08,
              y: -6,
              zIndex: 5,
            }}
            transition={{
              type: "spring",
              stiffness: 300,
              damping: 22,
            }}
            onMouseEnter={playHover}
            onClick={() => onOpen(it.img)}
            className="relative flex-shrink-0 w-44 md:w-64 h-72 rounded-md overflow-hidden bg-neutral-900 group/card outline-none focus:ring-2 focus:ring-red-500"
          >
            {/* Image */}
            <img
              src={it.img}
              alt={it.title}
              loading="lazy"
              className="w-full h-full object-contain bg-black"
            />

            {/* Netflix Overlay */}
            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-transparent opacity-0 group-hover/card:opacity-100 transition-opacity" />

            {/* Title */}
            <div className="absolute bottom-0 left-0 right-0 p-3 opacity-0 group-hover/card:opacity-100 transition-opacity">
              <p className="text-sm font-semibold text-white drop-shadow">
                {it.title}
              </p>
            </div>

            {/* Hover Border */}
            <div className="absolute inset-0 ring-0 group-hover/card:ring-2 ring-red-500/60 rounded-md transition-all" />
          </motion.button>
        ))}
      </div>
    </section>
  );
}

/* ---------------- Main Export ---------------- */
export function MovieRows({
  onOpenImage,
}: {
  onOpenImage: (img: string) => void;
}) {
  return (
    <div className="relative z-10 -mt-32 pb-24 bg-gradient-to-b from-transparent via-background to-background">
      {rows.map((r) => (
        <Row
          key={r.title}
          {...r}
          onOpen={onOpenImage}
        />
      ))}
    </div>
  );
}