import { useEffect, useState } from "react";
import { Bell, Search, Volume2, VolumeX } from "lucide-react";

const links = ["Home", "Birthday Shows", "Memories", "Gallery", "My Birthday"];

export function Navbar({
  profileName,
  muted,
  onToggleMute,
}: {
  profileName: string;
  muted: boolean;
  onToggleMute: () => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-30 transition-all duration-500 ${
        scrolled ? "bg-black/95 backdrop-blur" : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="flex items-center justify-between px-4 md:px-12 py-3">
        <div className="flex items-center gap-8">
          <span
            className="text-2xl md:text-3xl font-black tracking-tight text-primary text-glow-red"
            style={{ fontFamily: "'Bebas Neue', 'Impact', sans-serif" }}
          >
            JAZZZFLIX
          </span>
          <nav className="hidden md:flex items-center gap-6">
            {links.map((l, i) => (
              <a
                key={l}
                href="#"
                className={`text-sm transition-colors ${
                  i === 0 ? "text-white font-medium" : "text-neutral-300 hover:text-white"
                }`}
              >
                {l}
              </a>
            ))}
          </nav>
        </div>
        <div className="flex items-center gap-4 text-white">
          <button
            onClick={onToggleMute}
            className="hover:text-primary transition-colors"
            aria-label="Toggle sound"
          >
            {muted ? <VolumeX size={20} /> : <Volume2 size={20} />}
          </button>
          <Search size={20} className="hidden sm:block hover:text-primary cursor-pointer" />
          <Bell size={20} className="hidden sm:block hover:text-primary cursor-pointer" />
          <div className="w-8 h-8 rounded-md bg-gradient-to-br from-primary to-primary-glow flex items-center justify-center text-xs font-bold">
            {profileName.slice(0, 1)}
          </div>
        </div>
      </div>
    </header>
  );
}