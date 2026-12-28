import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

export function BuildingVideo({ src, poster }: { src: string; poster: string }) {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      void video.current?.play().catch(() => setPlaying(false));
    }
  }, []);
  return (
    <>
      <video
        ref={video}
        src={src}
        poster={poster}
        muted
        loop
        playsInline
        preload="metadata"
        aria-label="Kestrel Vault headquarters overview video"
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
        className="absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-[65%_center]"
      />
      <button
        type="button"
        aria-label={playing ? "Pause building video" : "Play building video"}
        onClick={() => {
          if (playing) video.current?.pause();
          else void video.current?.play().catch(() => setPlaying(false));
        }}
        className="absolute bottom-32 right-5 z-20 inline-flex items-center gap-2 rounded-full border border-hero-foreground/30 bg-hero/80 px-4 py-2 text-xs font-semibold text-hero-foreground sm:bottom-36"
      >
        {playing ? (
          <Pause className="h-4 w-4" aria-hidden="true" />
        ) : (
          <Play className="h-4 w-4" aria-hidden="true" />
        )}
        {playing ? "Pause video" : "Play video"}
      </button>
    </>
  );
}
