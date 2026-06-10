import { createFileRoute } from "@tanstack/react-router";
import { AnimatePresence } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IntroScreen } from "@/components/jazzflix/IntroScreen";
import { ProfileSelector } from "@/components/jazzflix/ProfileSelector";
import { LoadingScreen } from "@/components/jazzflix/LoadingScreen";
import { Navbar } from "@/components/jazzflix/Navbar";
import { HeroBanner } from "@/components/jazzflix/HeroBanner";
import { MovieRows } from "@/components/jazzflix/MovieRows";
import { VideoModal } from "@/components/jazzflix/VideoModal";
import { MoreInfoModal } from "@/components/jazzflix/MoreInfoModal";
import { ImagePreview } from "@/components/jazzflix/ImagePreview";
import { resumeAudio } from "@/lib/sounds";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "JAZZZFLIX — A Birthday Original" },
      { name: "description", content: "A cinematic, Netflix-style birthday experience made just for Jazzz." },
      { property: "og:title", content: "JAZZZFLIX — A Birthday Original" },
      { property: "og:description", content: "A cinematic, Netflix-style birthday experience made just for Jazzz." },
    ],
  }),
  component: Index,
});

type Scene = "intro" | "profiles" | "loading" | "home";

function Index() {
  const [scene, setScene] = useState<Scene>("intro");
  const [profile, setProfile] = useState("Jazzz");
  const [muted, setMuted] = useState(true);
  const [showVideo, setShowVideo] = useState(false);
  const [showInfo, setShowInfo] = useState(false);
  const [previewImg, setPreviewImg] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement>(null);

  // Resume audio context on first user interaction (browser autoplay policy)
  useEffect(() => {
    const handler = () => resumeAudio();
    window.addEventListener("pointerdown", handler, { once: true });
    return () => window.removeEventListener("pointerdown", handler);
  }, []);

  // Ambient music control
  useEffect(() => {
    const a = audioRef.current;
    if (!a) return;
    a.muted = muted;
    if (scene === "home" && !muted) a.play().catch(() => {});
    else a.pause();
  }, [muted, scene]);

  const handleSelect = (name: string) => {
    setProfile(name);
    setScene("loading");
    setTimeout(() => setScene("home"), 1400);
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Cinematic ambient track — royalty-free placeholder, replace freely */}
      <audio
        ref={audioRef}
        loop
        src="https://cdn.pixabay.com/audio/2022/10/30/audio_347111d654.mp3"
      />

      <AnimatePresence mode="wait">
        {scene === "intro" && <IntroScreen key="intro" onDone={() => setScene("profiles")} />}
        {scene === "profiles" && <ProfileSelector key="profiles" onSelect={handleSelect} />}
        {scene === "loading" && <LoadingScreen key="loading" />}
      </AnimatePresence>

      {scene === "home" && (
        <>
          <Navbar
            profileName={profile}
            muted={muted}
            onToggleMute={() => setMuted((m) => !m)}
          />
          <HeroBanner
            onPlay={() => setShowVideo(true)}
            onMoreInfo={() => setShowInfo(true)}
          />
          <MovieRows onOpenImage={setPreviewImg} />
          <footer className="px-4 md:px-12 pb-10 text-xs text-neutral-500">
            <p>© {new Date().getFullYear()} JAZZZFLIX · A Birthday Original · Made with ❤</p>
          </footer>
          <VideoModal open={showVideo} onClose={() => setShowVideo(false)} />
          <MoreInfoModal
            open={showInfo}
            onClose={() => setShowInfo(false)}
            onPlay={() => setShowVideo(true)}
          />
          <ImagePreview src={previewImg} onClose={() => setPreviewImg(null)} />
        </>
      )}
    </div>
  );
}
